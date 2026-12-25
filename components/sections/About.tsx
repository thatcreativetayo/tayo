"use client";

import Image from "next/image";
import React, { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import { motion, useReducedMotion } from "framer-motion";
import { easeOut, fadeUp, staggerChildren, viewportOnce } from "@/lib/motion";
import GithubActivity from "@/components/ui/github-activity";

const photos = [
  { src: "/me/food.webp", label: "fav food...", width: 200, height: 267 },
  { src: "/me/jos.webp", label: "jos GOATED view.", width: 200, height: 267 },
  { src: "/me/mac.webp", label: "dream setup.", width: 200, height: 267 },
  { src: "/me/me.webp", label: "this guy just seems chill, like me.", width: 200, height: 267 },
  { src: "/me/sun.webp", label: "random pic of the sun.", width: 200, height: 267 },
  { src: "/me/teejay.webp", label: "childhood pic, lol.", width: 200, height: 267 },
  { src: "/me/water.webp", label: "beautiful sea view", width: 200, height: 267 },
  { src: "/me/meme.webp", label: "my favourite meme.", width: 200, height: 267 },
];

// slight fixed rotation per photo so it reads as a natural fan, not perfectly aligned
const rotations = [-10, -8, -6, -4, -1, 4, 6, 8];

const OffScreen = () => {
  const [hovered, setHovered] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <AnimatedSection className="flex flex-col max-w-220 w-full p-7 text-center serif text-base/50 justify-center items-center py-24">
      <motion.div
        className="text-xl sm:text-2xl md:text-3xl font-bold"
        variants={fadeUp}
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={viewportOnce}
        transition={{ duration: 0.7, ease: easeOut }}
      >
        i build stuff,
        <Image
          src="/cursor.webp"
          alt="logo"
          width={32}
          height={32}
          loading="lazy"
          quality={85}
          className="size-8 border-3 border-white rounded-xl shadow-[0px_6px_6px_0px_#00000015,inset_0_0_14px_#000000] inline -rotate-7 mx-1"
        />
        code mostly,
        <Image
          src="/figma.webp"
          alt="logo"
          width={32}
          height={32}
          loading="lazy"
          quality={85}
          className="size-8 object-cover border-3 border-white rounded-xl shadow-[0px_6px_6px_0px_#00000015,inset_0_0_14px_#000000] inline -rotate-7 mx-1"
        />
        sometimes design, occasionally both at 2am for no good reason. no real
        plan to any of it, i just start and figure the rest out as i go. some of
        it ships, some of it quietly dies halfway, and that's fine, it's usually
        just me and whatever i'm working on at the time, nothing dramatic. this
        is where it all ends up eventually, the stuff that made it and the stuff
        that didn't. off the clock, I&apos;m probably rewatching an{" "}
        <Image
          src="/aot.webp"
          alt=""
          width={32}
          height={32}
          loading="lazy"
          quality={85}
          className="size-8 object-cover border-3 border-white rounded-xl shadow-[0px_6px_6px_0px_#00000015,inset_0_0_14px_#000000] inline -rotate-7 mx-1"
        />{" "}
        anime arc or grinding{" "}
        <Image
          src="/fc.webp"
          alt=""
          width={32}
          height={32}
          loading="lazy"
          quality={85}
          className="size-8 object-cover border-3 border-white rounded-xl shadow-[0px_6px_6px_0px_#00000015,inset_0_0_14px_#000000] inline -rotate-7 mx-1"
        />{" "}
        FC26.
      </motion.div>
      <motion.div
        className="flex w-full mt-16 flex-col"
        variants={staggerChildren(0.05, 0.1)}
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={viewportOnce}
      >
        <h1 className="serif text-2xl sm:text-3xl font-bold text-base mb-8 ml-0 sm:ml-8 text-left">
          off screen.
        </h1>
        <div className="-mt-3 flex w-full items-center justify-start overflow-x-auto px-6 pt-3 pb-4 md:mt-0 md:justify-center md:overflow-visible md:px-0 md:pt-0 md:pb-0">
          {photos.map((photo, i) => {
            const isHovered = hovered === i;
            const anyHovered = hovered !== null;

            return (
              <div
                key={photo.src}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className={`
              relative bg-white p-2 pb-4 shadow-lg shrink-0
              transition-all duration-300 ease-out cursor-pointer
              ${anyHovered ? "-mx-2" : "-mx-3"}
            `}
                style={{
                  transform: isHovered
                    ? "translateY(-12px) rotate(0deg) scale(1.08)"
                    : `rotate(${rotations[i]}deg)`,
                  zIndex: isHovered ? 20 : i,
                  boxShadow: isHovered
                    ? "0 20px 30px -10px rgba(45,25,9,0.35)"
                    : "0 8px 12px -4px rgba(45,25,9,0.15)",
                }}
              >
                <div className="w-20 h-28 sm:w-24 sm:h-32 overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.label}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    quality={80}
                    className="w-full h-full object-cover"
                  />
                </div>

                <span
                  className={`
    absolute left-1/2 bg-light shadow-md shadow-base/10 rounded-full px-4 py-0.25 text-base/75 font-bold -translate-x-1/2 -top-10
    text-sm whitespace-nowrap hidden md:block
    transition-all duration-300 ease-out
    ${
      isHovered
        ? "opacity-100 translate-y-0"
        : "opacity-0 translate-y-2 pointer-events-none"
    }
  `}
                >
                  {photo.label.split("").map((char, charIndex) => (
                    <span
                      key={charIndex}
                      className={`
        inline-block transition-all duration-200 ease-out
        ${isHovered ? "blur-0 opacity-100" : "blur-sm opacity-0"}
      `}
                      style={{
                        transitionDelay: isHovered
                          ? `${charIndex * 30}ms`
                          : "0ms",
                      }}
                    >
                      {char === " " ? "\u00A0" : char}
                    </span>
                  ))}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>
      <GithubActivity />
    </AnimatedSection>
  );
};

export default OffScreen;
