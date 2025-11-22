"use client";

interface LogoItem {
  image: string;
  name: string;
}

interface FlowingLogosProps {
  data: LogoItem[];
}

export function FlowingLogos({ data }: FlowingLogosProps) {
  // duplicate array to create seamless infinite scroll
  const logos = [...data, ...data];

  return (
    <div
      className="w-full overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, transparent 20%, black 40%, black 60%, transparent 80%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, transparent 20%, black 40%, black 60%, transparent 80%, transparent 100%)",
      }}
    >
      <div className="flex animate-logo-marquee whitespace-nowrap">
        {logos.map((logo, i) => (
          <span key={i} className="inline-block px-6">
            <span className="flex h-12 w-24 items-center justify-center grayscale transition-all duration-300 hover:grayscale-0 md:h-14 md:w-32">
              <img
                src={logo.image}
                alt={logo.name}
                className="h-auto max-h-8 w-auto object-contain md:max-h-10"
              />
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
