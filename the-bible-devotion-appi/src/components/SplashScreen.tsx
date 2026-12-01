import React, { useEffect, useState } from 'react';
import appIconImg from '../assets/images/bible_devotional_icon_1796104437647.jpg';

export const SplashScreen: React.FC = () => {
  const [fading, setFading] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 950);

    const removeTimer = window.setTimeout(() => {
      setDismissed(true);
    }, 1350);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (dismissed) {
    return null;
  }

  return (
    <div
      role="status"
      aria-label="Loading The Bible Devotional"
      onClick={() => {
        setFading(true);
        window.setTimeout(() => setDismissed(true), 250);
      }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#06163A] px-6 text-center transition-opacity duration-350 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center">
        {/* Soft golden ambient glow behind the app icon */}
        <div className="absolute -inset-6 rounded-full bg-amber-300/15 blur-2xl animate-pulse" />

        <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-3xl overflow-hidden shadow-2xl ring-1 ring-amber-200/30">
          <img
            src={appIconImg}
            alt="The Bible Devotional"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <h1 className="mt-6 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          The Bible Devotional
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm font-medium tracking-wide text-amber-200/85">
          Daily Word · KJV Bible · Classic Hymns
        </p>

        <div className="mt-7 w-40 h-1 rounded-full bg-white/15 overflow-hidden">
          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-amber-300 via-amber-100 to-amber-400 animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
