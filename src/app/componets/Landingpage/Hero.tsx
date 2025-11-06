"use client";
import React, { ReactNode, useState } from "react";
import Image from "next/image";
import { FACEBOOK_ACCOUNT, INSTAGRAM_ACCOUNT, TELEGRAM_ACCOUNT, TIKTOK_ACCOUNT, WHATSAPP_ACCOUNT, YOUTUBE_ACCOUNT } from "@/src/constant";

type SocialLink = {
  name: string;
  url: string;
  icon?: ReactNode;
  color?: string; // tailwind color class base
};

type HeroProps = {
  headline?: string;
  subhead?: string;
  socialLinks?: SocialLink[];
};

export default function Hero({
  headline = "The Property Mentor — Social Hub",
  subhead = "All my social profiles in one vibrant place. Follow, like, and stay updated.",
  socialLinks,
}: HeroProps) {
  const [copied, setCopied] = useState<string | null>(null);

  const defaults: SocialLink[] = [
    {
      name: "TikTok",
      url: TIKTOK_ACCOUNT,
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
          <path d="M17 3v6.5a5.5 5.5 0 1 1-5.5-5.5H17z" />
        </svg>
      ),
      color: "from-pink-500 to-yellow-400",
    },
    {
      name: "Telegram",
      url: TELEGRAM_ACCOUNT,
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
          <path d="M21.5 3.3L2.7 10.8c-.7.3-.7 1.3.1 1.6l4.8 1.5 1.9 6.3c.2.8 1.2 1 1.6.3l2.4-3.9 4 3c.7.5 1.6.1 1.8-.8l3.3-16.9c.2-1-.9-1.7-1.7-1.3z" />
        </svg>
      ),
      color: "from-blue-400 to-blue-600",
    },
    {
      name: "Instagram",
      url: INSTAGRAM_ACCOUNT,
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
          <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z" />
        </svg>
      ),
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "YouTube",
      url: YOUTUBE_ACCOUNT,
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
          <path d="M10 15l5-3-5-3v6z" />
          <path d="M21 7s-.2-1.4-.8-2c-.8-.8-1.7-.8-2.1-.9C15.7 4 12 4 12 4h-.1s-3.7 0-6 .1c-.4.1-1.3.1-2.1.9C3.2 5.6 3 7 3 7S3 8.6 3 10.2v3.6C3 17.4 3.2 19 3.2 19s.2 1.4.8 2c.8.8 1.8.8 2.3.9 1.7.1 7.5.1 7.5.1s3.7 0 6-.1c.4-.1 1.3-.1 2.1-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-3.6C21 8.6 21 7 21 7z" />
        </svg>
      ),
      color: "from-red-500 to-orange-400",
    },
    {
      name: "Facebook",
      url: FACEBOOK_ACCOUNT,
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
          <path d="M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 5 3.7 9.1 8.5 9.9v-7H8.1v-3h2.4V9.2c0-2.4 1.4-3.7 3.5-3.7 1 0 2 .1 2 .1v2.2h-1.1c-1.1 0-1.4.7-1.4 1.4v1.7h2.5l-.4 3h-2.1v7C18.3 21.1 22 17 22 12z" />
        </svg>
      ),
      color: "from-blue-600 to-blue-700",
    },
    {
      name: "WhatsApp",
      url: WHATSAPP_ACCOUNT,
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
          <path d="M20.52 3.48A11.9 11.9 0 0 0 12 .25C5.7.25.92 4.87.45 10.9c-.2 2.3.54 4.44 2.05 6.06L1 23l6.2-1.55c1.5.43 3.1.65 4.8.65 6.3 0 11.1-4.62 11.56-10.65.15-2.31-.46-4.44-1.99-6.07zM12 20.5c-1.5 0-3-.36-4.33-1.03l-.31-.18-3.69.92.98-3.59-.2-.36A8.44 8.44 0 0 1 3.5 10.9c0-4.28 3.5-7.75 8-7.75 4.4 0 7.9 3.47 7.9 7.75 0 4.27-3.5 7.74-7.9 7.74z" />
        </svg>
      ),
      color: "from-green-400 to-green-600",
    },
  ];

  const links = socialLinks && socialLinks.length ? socialLinks : defaults;

  function handleCopy(url: string) {
    navigator.clipboard?.writeText(url).then(() => {
      setCopied(url);
      setTimeout(() => setCopied(null), 1800);
    });
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-pink-50 py-12 md:py-20">
      {/* decorative blobs */}
      <div className="pointer-events-none absolute -right-32 -top-20 w-72 h-72 bg-gradient-to-tr from-pink-300 to-yellow-300 rounded-full blur-3xl opacity-30 transform rotate-12" />
      <div className="pointer-events-none absolute -left-24 -bottom-24 w-96 h-96 bg-gradient-to-tr from-indigo-300 to-teal-300 rounded-full blur-3xl opacity-25 transform -rotate-12" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 rounded-full bg-white p-2 shadow-lg" style={{ width: 64, height: 64 }}>
                {/* constrained image: avoid `fill` so it doesn't expand unexpectedly */}
                <Image src="/thepropertymentor.png" width={56} height={56} alt="logo" className="object-contain" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900">
                  {headline}
                </h1>
                <p className="mt-1 text-sm sm:text-base text-gray-600 max-w-xl">{subhead}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              {/* <a
                href={TIKTOK_ACCOUNT}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 text-white font-semibold shadow-lg hover:scale-105 transform transition"
                aria-label="Follow on TikTok"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5" fill="currentColor" aria-hidden>
                  <path d="M35.25 9.5v11.28a9.33 9.33 0 0 1-4.9-1.43 8.89 8.89 0 0 1-4.1-7.85H19.5v18.2A9.5 9.5 0 1 1 31 40.5V25.5a14.5 14.5 0 0 0 4.25 0V9.5h0z" />
                </svg>
                Follow @the_property_mentor
              </a> */}

            <div>
              <p className="text-xs text-gray-500 mb-2">Follow me on</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {links.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-white ${s.color ? `bg-gradient-to-r ${s.color}` : 'bg-gray-500'} shadow-sm hover:opacity-95 w-full`}
                    aria-label={`Follow on ${s.name}`}
                  >
                    <span className="flex-none">{s.icon}</span>
                    <span className="truncate">{s.name}</span>
                  </a>
                ))}
              </div>
            </div>
            </div>

            <div className="mt-4">
              <p className="text-sm text-gray-600">Quick actions</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {links.map((s) => (
                  <button
                    key={s.name + '-copy'}
                    onClick={() => handleCopy(s.url)}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-md border bg-white text-sm shadow-sm hover:shadow-md"
                    aria-label={`Copy ${s.name} link`}
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 text-gray-600" fill="currentColor" aria-hidden>
                      <path d="M16 1H4c-1.1 0-2 .9-2 2v12h2V3h12V1zM21 5H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h13c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h13v14z" />
                    </svg>
                    <span className="truncate max-w-[10rem]">{s.name} link</span>
                    {copied === s.url && <span className="ml-2 text-xs text-green-600">Copied</span>}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="order-first lg:order-last flex items-center justify-center">
            <div className="w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl transform hover:scale-102 transition">
              <div className="aspect-w-16 aspect-h-9 bg-gradient-to-br from-indigo-500 to-pink-400 rounded-2xl flex items-center justify-center text-white text-lg font-bold">
                <div className="p-6 text-center">
                  <div className="text-2xl sm:text-3xl font-extrabold">Welcome to the hub</div>
                  <div className="mt-2 text-sm opacity-90">Tap a profile, follow, and never miss an update.</div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                <div>Let's build vibrant communities</div>
                <div className="hidden sm:block">Built for growth</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
