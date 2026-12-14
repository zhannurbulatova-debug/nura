import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Download, Share, Smartphone, X } from 'lucide-react';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation"
        title="Установить игру как приложение на экран"
      >
        <Download className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Установить</span>
        <span className="sm:hidden">PWA</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="min-h-[38px] px-2.5 py-1.5 rounded-xl bg-[#f3ead8] hover:bg-[#eadcc4] border border-[#d7c3a1] text-stone-800 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer touch-manipulation"
        >
          <Smartphone className="w-3.5 h-3.5 text-emerald-700" />
          <span>На экран</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-[2px] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Установка на iPhone и iPad"
          >
            <div className="w-full max-w-sm rounded-3xl bg-[#fffaf0] border border-[#dfd0b4] p-5 shadow-2xl">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display text-lg font-bold text-stone-900">
                  Добавить на экран iPhone
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-stone-500 hover:bg-stone-200/60 cursor-pointer"
                  aria-label="Закрыть"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ol className="space-y-2 text-sm text-stone-700 mt-3">
                <li className="flex items-center gap-2">
                  <span className="font-bold text-emerald-800">1.</span>
                  <span>
                    Нажмите кнопку <strong>Поделиться</strong>{' '}
                    <Share className="inline w-4 h-4 text-sky-700 align-text-bottom" />{' '}
                    на панели Safari.
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="font-bold text-emerald-800">2.</span>
                  <span>
                    Прокрутите вниз и выберите{' '}
                    <strong>«На экран „Домой“»</strong>.
                  </span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full min-h-[44px] rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold cursor-pointer"
              >
                Понятно
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
