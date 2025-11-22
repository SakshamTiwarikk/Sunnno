"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Plus, SlidersHorizontal, Dices, Music, Play } from "lucide-react";
import { cn } from "../../lib/utils";
import { FlowingLogos } from "../ui/flowing-logos";

type SongCardProps = {
  imageUrl: string;
  title: string;
  artist: string;
  avatarUrl: string;
  className?: string;
};

const SongCard = ({
  imageUrl,
  title,
  artist,
  avatarUrl,
  className,
}: SongCardProps) => (
  <div className={cn("cursor-pointer shadow-2xl", className)}>
    <div className="h-full w-full">
      <div className="relative h-full w-full origin-top overflow-hidden rounded-[12px] transition-transform duration-300 hover:scale-[102%] md:h-[311px]">
        <Image
          src={imageUrl}
          alt={title}
          width={208}
          height={311}
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-black/50 backdrop-blur-sm">
            <Play
              className="h-7 w-7 text-white/70"
              fill="currentColor"
              style={{ strokeWidth: 1, marginLeft: "4px" }}
            />
          </div>
        </div>
        <div className="absolute bottom-[14px] left-[14px] right-[14px] z-10 [text-shadow:0_2px_10px_rgba(0,0,0,0.8)]">
          <div className="mb-1 truncate text-sm font-medium leading-4 text-white">
            {title}
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-5 w-5 flex-shrink-0">
              <Image
                src={avatarUrl}
                alt={artist}
                width={20}
                height={20}
                className="h-full w-full rounded-full"
              />
            </div>
            <div className="truncate text-[11px] font-medium leading-[14px] text-white/80">
              {artist}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const TEXTS = [
  "Make a house song about quitting your job",
  "a synth-pop track about a robot finding love",
  "Make a country song about Jess being late",
  "a lo-fi beat to study to",
];

const HeroSection = () => {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % TEXTS.length;
      const fullText = TEXTS[i];

      if (isDeleting) {
        setText(fullText.substring(0, text.length - 1));
        setTypingSpeed(75);
      } else {
        setText(fullText.substring(0, text.length + 1));
        setTypingSpeed(150);
      }

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2500);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum]);

  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);
    return () => clearInterval(cursorTimer);
  }, []);

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-black font-sans">
      <div className="absolute inset-0 z-0 h-full w-full animate-in fade-in duration-[1500ms]">
        <Image
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6bfc0bd1-032c-4e6d-90f8-623f057fc17b-suno-com/assets/images/Aura-1-Hero-Web-1.jpg"
          alt="Suno background aura"
          layout="fill"
          objectFit="cover"
          priority
        />
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      <div className="relative z-10 flex w-full flex-col items-center justify-center p-5 animate-in fade-in duration-1000">
        <SongCard
          imageUrl="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6bfc0bd1-032c-4e6d-90f8-623f057fc17b-suno-com/assets/images/image_81f71956-de7e-45ef-8486-513bb6df5286-2.jpeg"
          title="Signal Fade"
          artist="MakMuzical"
          avatarUrl="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6bfc0bd1-032c-4e6d-90f8-623f057fc17b-suno-com/assets/images/90a5e6b8-3.webp"
          className="absolute left-[-2%] top-1/2 -translate-y-1/2 transform hidden lg:block lg:w-52"
        />

        <SongCard
          imageUrl="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6bfc0bd1-032c-4e6d-90f8-623f057fc17b-suno-com/assets/images/image_video_upload_688f43d5-69fd-428c-b08b-db573cc-4.jpeg"
          title="I am in - I am out EDM"
          artist="EUMAK4U"
          avatarUrl="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6bfc0bd1-032c-4e6d-90f8-623f057fc17b-suno-com/assets/images/1c9f6cdd-1f1f-4aef-b91d-08aacf97cca1-5.jpeg"
          className="absolute right-[-2%] top-1/2 -translate-y-1/2 transform hidden lg:block lg:w-52"
        />

        <section className="z-10 w-full [@media(max-height:549px)]:mt-20">
          <div className="text-center">
            <h1 className="mx-auto h-auto max-w-[854px] px-5 text-center font-display text-[48px] font-medium leading-[44px] tracking-[-0.02em] text-white transition-all duration-300 md:h-[150px] md:px-0 md:text-7xl md:leading-[72px]">
              {text}
              <span
                className={`ml-2.5 inline-block w-0.5 bg-white align-middle transition-opacity duration-100 h-[44px] md:h-[64px] ${showCursor ? "opacity-100" : "opacity-0"}`}
              ></span>
            </h1>
          </div>
          <div>
            <h2 className="mx-auto max-w-[310px] pt-3 text-center font-body text-base font-light leading-6 text-foreground-secondary md:max-w-[410px]">
              Start with a simple prompt or dive into our pro editing tools,
              your next track is just a step away.
            </h2>
          </div>
        </section>

        <section className="z-10 mx-auto mt-6 w-full max-w-[800px]">
          <div className="relative flex w-full flex-col gap-2 rounded-[20px] border border-white/10 bg-white/10 backdrop-blur-[18.8px]">
            <div className="mx-5 mt-4 flex flex-1 items-end">
              <textarea
                className="w-full resize-none overflow-hidden rounded-xl bg-transparent px-1 text-base leading-7 text-white outline-none placeholder:text-white/40 md:text-lg md:leading-8"
                placeholder="Chat to make music"
                rows={1}
              />
            </div>
            <div className="flex items-center gap-2 px-5 pb-4">
              <button className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-white/5 transition-colors duration-150 hover:bg-white/10 active:bg-white/15">
                <Plus className="h-5 w-5 text-white/80" />
              </button>
              <button className="flex h-9 items-center justify-center gap-1.5 rounded-full bg-white/5 px-3 transition-colors duration-150 hover:bg-white/10 active:bg-white/15 md:w-auto md:justify-start">
                <SlidersHorizontal className="h-4 w-4 text-white/80" />
                <span className="hidden text-sm text-white/80 md:inline">
                  Advanced
                </span>
              </button>
              <div className="flex-1" />
              <button className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-white/5 transition-colors duration-150 hover:bg-white/10 active:bg-white/15">
                <Dices className="h-5 w-5 text-white/80" />
              </button>
              <button className="flex flex-shrink-0 items-center justify-center rounded-full bg-primary px-3.5 py-1.5 font-sans text-sm font-medium text-white shadow-lg transition-opacity duration-300 ease-in-out hover:opacity-90 md:px-4 md:py-2">
                <span className="mr-0 md:mr-1.5">
                  <Music className="h-4 w-4" />
                </span>
                <span className="hidden md:block">Create</span>
              </button>
            </div>
          </div>
        </section>
        <section className="z-10 mt-16 flex w-full justify-center">
          <div className="w-full max-w-[1200px] px-5">
            <FlowingLogos
              data={[
                {
                  image:
                    "https://cdn-o.suno.com/splash-page/logo-cloud/Billboard_logo.svg",
                  name: "Billboard",
                },
                {
                  image:
                    "https://cdn-o.suno.com/splash-page/logo-cloud/COMPLEX_Magazine_logo.svg",
                  name: "Complex",
                },
                {
                  image:
                    "https://cdn-o.suno.com/splash-page/logo-cloud/Forbes_logo.svg",
                  name: "Forbes",
                },
                {
                  image:
                    "https://cdn-o.suno.com/splash-page/logo-cloud/Rolling_Stone_logo.svg",
                  name: "Rolling Stone",
                },
                {
                  image:
                    "https://cdn-o.suno.com/splash-page/logo-cloud/Variety_logo.svg",
                  name: "Variety",
                },
                {
                  image:
                    "https://cdn-o.suno.com/splash-page/logo-cloud/Wired_logo.svg",
                  name: "Wired",
                },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default HeroSection;
