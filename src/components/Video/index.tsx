"use client";

import VideoModal from "@/components/video-modal";
import Image from "next/image";
import { useState } from "react";
import SectionTitle from "../Common/SectionTitle";

export default function Video() {
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      <section className="relative z-10 py-16 md:py-20 lg:py-28 bg-light dark:bg-dark">
        <div className="container">
          <SectionTitle
            title="We Help You Launch Fast"
            paragraph="GammaSweep provides a fully compliant, scalable, and ready-to-use platform for social sweepstakes and gaming operators. Launch quickly, scale safely, and delight your users."
            center
            mb="80px"
          />
        </div>

        <div className="relative overflow-hidden">
          <div className="-mx-4 flex flex-wrap justify-center">
            <div className="w-full px-4">
              <div className="mx-auto max-w-[770px] overflow-hidden rounded-xl shadow-lg">
                <div className="relative aspect-[77/40] flex items-center justify-center">
                  <Image
                    src="/images/video/image.png"
                    alt="GammaSweep platform demo"
                    className="object-cover"
                    fill
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      aria-label="Play Video"
                      onClick={() => setOpen(true)}
                      className="flex h-[80px] w-[80px] items-center justify-center rounded-full bg-blue/10 text-blue shadow-lg transition hover:bg-blue/20 cursor-pointer"
                    >
                      <svg
                        width="20"
                        height="22"
                        viewBox="0 0 16 18"
                        className="fill-current"
                      >
                        <path d="M15.5 8.13397C16.1667 8.51888 16.1667 9.48112 15.5 9.86602L2 17.6603C1.33333 18.0452 0.5 17.564 0.5 16.7942V1.20577C0.5 0.43597 1.33333 -0.0451549 2 0.339745L15.5 8.13397Z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute inset-0 z-[-1] bg-[url('/images/video/shape.svg')] bg-cover bg-center bg-no-repeat" />
        </div>
      </section>

      <VideoModal
        isOpen={isOpen}
        onClose={() => setOpen(false)}
        channel="youtube"
        videoId="L61p2uyiMSo"
      />
    </>
  );
}
