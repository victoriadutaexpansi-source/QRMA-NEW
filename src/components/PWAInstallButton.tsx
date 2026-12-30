import { useState } from 'react';
import { Download, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="fixed bottom-3 left-3 z-40 inline-flex items-center gap-1.5 rounded-lg bg-blue-600/95 px-3 py-1.5 text-xs font-semibold text-white shadow-lg ring-1 ring-sky-300/40 backdrop-blur hover:bg-blue-500 transition cursor-pointer"
      >
        <Download className="w-3.5 h-3.5" />
        Pasang Aplikasi
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="fixed bottom-3 left-3 z-40 inline-flex items-center gap-1.5 rounded-lg bg-slate-800/90 px-3 py-1.5 text-xs font-medium text-sky-100 shadow-lg ring-1 ring-sky-400/30 backdrop-blur hover:bg-slate-700 transition cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          Pasang di iOS
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <div className="w-full max-w-sm rounded-xl border border-slate-700 bg-slate-900 p-5 text-slate-100 shadow-2xl">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-white">Pasang di iPhone / iPad</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="text-slate-400 hover:text-white cursor-pointer"
                  aria-label="Tutup"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs leading-relaxed text-slate-300">
                1. Tekan tombol <strong>Bagikan (Share)</strong> di Safari.<br />
                2. Gulir ke bawah lalu pilih <strong>Tambahkan ke Layar Utama</strong>.
              </p>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
