"use strict";
const parser_1 = require("@babel/parser");
const MagicString = require("magic-string");
const { walk } = require("estree-walker");
const path = require("path");

module.exports = componentTagger;

/* ───────────────────────────────────────────── Blacklists */
const threeFiberElems = [ /* ... unchanged ... */ ];
const dreiElems = [ /* ... unchanged ... */ ];

const shouldTag = (name) => !threeFiberElems.includes(name) && !dreiElems.includes(name);
const isNextImageAlias = (aliases, name) => aliases.has(name);

const extractLiteralValue = (node) => {
    if (!node) return undefined;
    switch (node.type) {
        case 'StringLiteral':
        case 'NumericLiteral':
        case 'BooleanLiteral':
            return node.value;
        case 'ObjectExpression':
            const obj = {};
            for (const prop of node.properties) {
                if (prop.type === 'ObjectProperty' && !prop.computed) {
                    const key = prop.key.type === 'Identifier' ? prop.key.name : prop.key.value;
                    obj[key] = extractLiteralValue(prop.value);
                }
            }
            return obj;
        case 'ArrayExpression':
            return node.elements.map((el) => extractLiteralValue(el));
        default:
            return undefined;
    }
};

const findVariableDeclarations = (ast) => {
    const variables = new Map();
    walk(ast, {
        enter(node) {
            if (node.type === 'VariableDeclaration') {
                for (const declarator of node.declarations) {
                    if (declarator.id.type === 'Identifier' && declarator.init) {
                        const value = extractLiteralValue(declarator.init);
                        variables.set(declarator.id.name, {
                            name: declarator.id.name,
                            type: Array.isArray(value)
                                ? 'array'
                                : typeof value === 'object'
                                ? 'object'
                                : 'primitive',
                            value,
                            arrayItems: Array.isArray(value) ? value : undefined,
                            loc: declarator.loc?.start
                        });
                    }
                }
            }
        }
    });
    return variables;
};

const findMapContext = (node, variables) => {
    let current = node;
    let depth = 0;
    while (current && depth < 10) {
        if (
            current.type === 'CallExpression' &&
            current.callee?.type === 'MemberExpression' &&
            current.callee.property?.name === 'map'
        ) {
            const arrayName = current.callee.object?.name;
            const mapCallback = current.arguments?.[0];
            if (arrayName && mapCallback?.type === 'ArrowFunctionExpression') {
                const itemParam = mapCallback.params?.[0];
                const indexParam = mapCallback.params?.[1];
                if (itemParam?.type === 'Identifier') {
                    const varInfo = variables.get(arrayName);
                    return {
                        arrayName,
                        itemVarName: itemParam.name,
                        arrayItems: varInfo?.arrayItems,
                        arrayLoc: varInfo?.loc,
                        indexVarName:
                            indexParam?.type === 'Identifier'
                                ? indexParam.name
                                : undefined
                    };
                }
            }
        }
        current = current.parent;
        depth++;
    }
    return null;
};

const getSemanticName = (node, mapContext, imageAliases) => {
    const tagName =
        node.name.type === 'JSXIdentifier'
            ? node.name.name
            : node.name.type === 'JSXMemberExpression'
            ? `${node.name.object.name}.${node.name.property.name}`
            : null;

    if (!tagName) return null;
    return isNextImageAlias(imageAliases, tagName) ? 'img' : tagName;
};

function componentTagger(src, map) {
    const done = this.async();
    try {
        if (/node_modules/.test(this.resourcePath))
            return done(null, src, map);

        const ast = parser_1.parse(src, {
            sourceType: 'module',
            plugins: ['jsx', 'typescript'],
        });

        const ms = new MagicString(src);
        const rel = path.relative(process.cwd(), this.resourcePath);
        let mutated = false;

        walk(ast, {
            enter(node, parent) {
                if (parent && !Object.prototype.hasOwnProperty.call(node, 'parent')) {
                    Object.defineProperty(node, 'parent', { value: parent, enumerable: false });
                }
            }
        });

        const variables = findVariableDeclarations(ast);

        const imageAliases = new Set();
        walk(ast, {
            enter(node) {
                if (node.type === 'ImportDeclaration' &&
                    node.source.value === 'next/image') {
                    for (const spec of node.specifiers) {
                        imageAliases.add(spec.local.name);
                    }
                }
            }
        });

        walk(ast, {
            enter(node) {
                if (node.type !== 'JSXOpeningElement') return;

                const mapContext = findMapContext(node, variables);
                const semanticName = getSemanticName(node, mapContext, imageAliases);
                if (!semanticName) return;

                const { line, column } = node.loc.start;
                let orchidsId = `${rel}:${line}:${column}`;

                if (mapContext) orchidsId += `@${mapContext.arrayName}`;

                node.attributes?.forEach((attr) => {
                    if (
                        attr.type === 'JSXAttribute' &&
                        attr.value?.type === 'JSXExpressionContainer' &&
                        attr.value.expression?.type === 'Identifier'
                    ) {
                        const ref = variables.get(attr.value.expression.name);
                        if (ref) orchidsId += `@${ref.name}`;
                    }
                });

                if (mapContext?.indexVarName) {
                    ms.appendLeft(
                        node.name.end,
                        ` data-map-index={${mapContext.indexVarName}}`
                    );
                }

                ms.appendLeft(
                    node.name.end,
                    ` data-orchids-id="${orchidsId}" data-orchids-name="${semanticName}"`
                );
                mutated = true;
            }
        });

        if (!mutated) return done(null, src, map);

        const out = ms.toString();
        const outMap = ms.generateMap({ hires: true });

        done(null, out, JSON.stringify(outMap));
    } catch (err) {
        done(err);
    }
}
