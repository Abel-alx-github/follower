'use client';
import { TIKTOK_ACCOUNT } from '@/src/constant';
import React, { useState, useEffect } from 'react';
// NOTE: Removed 'next/script' import as it causes compilation errors in non-Next.js environments.

// --- TYPES & MOCK DATA ---
type Video = {
  id: string;
  citeUrl: string;
  caption: string;
};

const MOCK_TIKTOK_VIDEOS: Video[] = [
//   {
//     id: '7560386758941166860',
//     citeUrl: 'https://www.tiktok.com/@elshuftyosa05/video/7560386758941166860',
//     caption: 'The future of short form content.',
//   },
//   {
//     id: '7541843935543512376',
//     citeUrl: 'https://www.tiktok.com/@elshuftyosa05/video/7541843935543512376',
//     caption: 'Learn something new every day!',
//   },
//   {
//     id: '7541843935543512376',
//     citeUrl: 'https://www.tiktok.com/@elshuftyosa05/video/7541843935543512376',
//     caption: 'Another example video.',
//   },
];

// --- HELPER: Generate TikTok embed blockquote HTML ---
const generateEmbedHtml = (videoId: string, citeUrl: string, caption: string): string => `
  <blockquote
    class="tiktok-embed"
    cite="${citeUrl}"
    data-video-id="${videoId}"
    style="max-width: 605px; min-width: 325px;"
  >
    <section>
      <a target="_blank" rel="noopener noreferrer" href="${citeUrl}">${caption}</a>
    </section>
  </blockquote>
`;

// --- CORE COMPONENT: TikTokEmbed ---
type TikTokEmbedProps = {
  videoId: string;
  citeUrl: string;
  caption?: string;
};

const TikTokEmbed: React.FC<TikTokEmbedProps> = ({ videoId, citeUrl, caption }) => {
  const htmlContent = generateEmbedHtml(videoId, citeUrl, caption ?? '');

  return (
    <div className="mx-auto w-full max-w-sm bg-white p-4 rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
      <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
    </div>
  );
};

// --- MAIN APPLICATION COMPONENT ---
export default function App(): React.ReactElement {
//   const [videos, setVideos] = useState<Video[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Simulate fetching data
//     setVideos(MOCK_TIKTOK_VIDEOS);
//     setLoading(false);

//     // Inject TikTok embed script once
//     const scriptId = 'tiktok-embed-script';
//     if (!document.getElementById(scriptId)) {
//       const script = document.createElement('script');
//       script.id = scriptId;
//       script.src = 'https://www.tiktok.com/embed.js';
//       script.async = true;
//       document.body.appendChild(script);

//       // Optional cleanup on unmount
//       return () => {
//         // keep the script in DOM if you want reuse; uncomment to remove on unmount:
//         // if (document.getElementById(scriptId)) document.body.removeChild(script);
//       };
//     }
//     // No cleanup needed if script already exists
//     return;
//   }, []);

  return (
    <div className="min-h-[80vh] bg-gray-50 p-4 md:p-10 font-sans">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-indigo-700 tracking-tight sm:text-6xl">
         The Property Mentor Social Media Hub
        </h1>
        <p className="mt-3 text-xl text-gray-500 max-w-2xl mx-auto">
          {/* All the latest videos and content in one place. */}
        </p>
        {/* TikTok Follow Button */}
        <div className="mt-6 flex justify-center">
          <a
            href={TIKTOK_ACCOUNT}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 text-white font-semibold px-5 py-2 rounded-full shadow-lg hover:scale-105 transform transition" 
            aria-label="Follow @the_property_mentor on TikTok"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5" fill="currentColor" aria-hidden>
              <path d="M35.25 9.5v11.28a9.33 9.33 0 0 1-4.9-1.43 8.89 8.89 0 0 1-4.1-7.85H19.5v18.2A9.5 9.5 0 1 1 31 40.5V25.5a14.5 14.5 0 0 0 4.25 0V9.5h0z" />
            </svg>
            Follow @the_property_mentor
          </a>
        </div>
      </header>

      {/* {loading ? (
        <div className="flex justify-center items-center h-64">
          <p className="text-xl text-gray-400">Loading videos...</p>
        </div>
      ) : (
        <section className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">Latest TikToks</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video) => (
              <div key={video.id} className="flex justify-center">
                <TikTokEmbed videoId={video.id} citeUrl={video.citeUrl} caption={video.caption} />
              </div>
            ))}
          </div>

          <p className="mt-12 text-center text-sm text-gray-500">
            Videos are embedded using TikTok's official script for dynamic loading.
          </p>
        </section>
      )} */}
    </div>
  );
}