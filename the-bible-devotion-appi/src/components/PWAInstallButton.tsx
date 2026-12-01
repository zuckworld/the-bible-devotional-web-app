import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useAppState } from '../contexts/AppStateContext';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { isDarkMode, showToast } = useAppState();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleInstall = async () => {
    const accepted = await install();
    if (accepted) {
      showToast('The Bible Devotional installed! You can launch it from your home screen.');
    }
  };

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={handleInstall}
        aria-label="Install The Bible Devotional app"
        className={`inline-flex items-center gap-1.5 rounded-xl font-semibold transition shadow-sm ${
          compact ? 'px-2.5 py-2 text-xs' : 'px-3.5 py-2 text-xs'
        } ${
          isDarkMode
            ? 'bg-[#A7B9FF] text-[#09111F] hover:bg-[#93a8fa]'
            : 'bg-[#0B1F4D] text-white hover:bg-[#132c68]'
        }`}
      >
        <Download className="w-4 h-4 shrink-0" />
        <span className={compact ? 'hidden sm:inline' : ''}>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          aria-label="Install The Bible Devotional on iOS"
          className={`inline-flex items-center gap-1.5 rounded-xl border font-semibold transition ${
            compact ? 'px-2.5 py-2 text-xs' : 'px-3.5 py-2 text-xs'
          } ${
            isDarkMode
              ? 'bg-[#111827] border-[#243041] text-[#A7B9FF] hover:border-[#A7B9FF]'
              : 'bg-[#F8FAFC] border-[#E5E7EB] text-[#0B1F4D] hover:border-[#0B1F4D]'
          }`}
        >
          <Download className="w-4 h-4 shrink-0" />
          <span className={compact ? 'hidden sm:inline' : ''}>Install App</span>
        </button>

        {showIOSGuide ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
            <div
              className={`w-full max-w-sm rounded-2xl border p-5 shadow-xl ${
                isDarkMode ? 'bg-[#111827] border-[#243041] text-[#F5F7FA]' : 'bg-white border-[#E5E7EB] text-[#111827]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-extrabold">Install on iPhone / iPad</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close install instructions"
                  className="p-1.5 rounded-lg opacity-70 hover:opacity-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className={`mt-3 space-y-2 text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                <li className="flex items-start gap-2">
                  <span className="font-bold">1.</span>
                  <span>
                    Tap the <strong className="inline-flex items-center gap-1">Share <Share className="w-3.5 h-3.5 inline" /></strong> button in Safari&apos;s toolbar.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold">2.</span>
                  <span>
                    Scroll down and tap <strong>Add to Home Screen</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold">3.</span>
                  <span>
                    Tap <strong>Add</strong> to use The Bible Devotional as a full-screen app with offline devotionals and hymns.
                  </span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className={`mt-4 w-full rounded-xl py-2.5 text-xs font-bold ${
                  isDarkMode ? 'bg-[#A7B9FF] text-[#09111F]' : 'bg-[#0B1F4D] text-white'
                }`}
              >
                Got It
              </button>
            </div>
          </div>
        ) : null}
      </>
    );
  }

  return null;
};

export default PWAInstallButton;
