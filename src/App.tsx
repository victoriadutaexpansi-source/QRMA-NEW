/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { PWAInstallButton } from './components/PWAInstallButton';

const LOGO_SRC = '/assets/aistudio/file_0000000098488211a27a828fe0b367ba_2cc3bda8.png';

export default function App() {
  const [phase, setPhase] = useState<'show' | 'exit' | 'done'>('show');

  useEffect(() => {
    const exitTimer = window.setTimeout(() => setPhase('exit'), 3150);
    const doneTimer = window.setTimeout(() => setPhase('done'), 3750);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  const skipIntro = () => {
    if (phase === 'done') return;
    setPhase('exit');
    window.setTimeout(() => setPhase('done'), 420);
  };

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#060c18]">
      <iframe
        src="/assets/aistudio/KardioScan-lengkap_0bda74c9.html"
        title="KardioScan"
        allow="hid; usb; web-share; bluetooth"
        className="w-full h-full border-0 block"
      />

      {phase !== 'done' && (
        <div
          onClick={skipIntro}
          role="presentation"
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden cursor-pointer select-none transition-all duration-500 ease-out ${
            phase === 'exit' ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 42%, #0e2444 0%, #091529 45%, #050a14 100%)',
          }}
        >
          {/* Subtle ambient radial glow */}
          <div
            className="pointer-events-none absolute w-[420px] h-[420px] rounded-full blur-3xl opacity-35"
            style={{
              background:
                'radial-gradient(circle, rgba(34,211,238,0.45) 0%, rgba(37,99,235,0.25) 45%, transparent 72%)',
            }}
          />

          {/* Decorative subtle technical grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(124,184,247,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(124,184,247,0.6) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          {/* Logo stage with concentric orbital & sonar rings */}
          <div className="relative flex items-center justify-center w-56 h-56 sm:w-64 sm:h-64">
            <div className="q-pulse-1 pointer-events-none absolute w-40 h-40 sm:w-44 sm:h-44 rounded-full border border-cyan-400/70" />
            <div className="q-pulse-2 pointer-events-none absolute w-40 h-40 sm:w-44 sm:h-44 rounded-full border border-blue-400/60" />

            {/* Outer rotating dashed orbit */}
            <svg
              className="q-orbit-a pointer-events-none absolute inset-0 w-full h-full"
              viewBox="0 0 240 240"
              aria-hidden="true"
            >
              <circle
                cx="120"
                cy="120"
                r="110"
                fill="none"
                stroke="rgba(56,189,248,0.45)"
                strokeWidth="1.5"
                strokeDasharray="10 8 24 8"
              />
              <circle cx="120" cy="10" r="3" fill="#22d3ee" />
            </svg>

            {/* Inner reverse-rotating arc */}
            <svg
              className="q-orbit-b pointer-events-none absolute inset-3 w-[calc(100%-1.5rem)] h-[calc(100%-1.5rem)]"
              viewBox="0 0 220 220"
              aria-hidden="true"
            >
              <circle
                cx="110"
                cy="110"
                r="102"
                fill="none"
                stroke="rgba(96,165,250,0.4)"
                strokeWidth="2"
                strokeDasharray="65 40 30 40"
                strokeLinecap="round"
              />
            </svg>

            {/* Circular emblem frame */}
            <div className="q-logo-wrap relative w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-white p-1 overflow-hidden shadow-[0_0_55px_rgba(34,211,238,0.38),0_0_20px_rgba(37,99,235,0.45)] ring-2 ring-cyan-300/70">
              <img
                src={LOGO_SRC}
                alt="PT. Victoria Duta Expansi"
                className="w-full h-full object-contain rounded-full"
              />
              <div
                className="q-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.85) 50%, transparent 100%)',
                }}
              />
            </div>
          </div>

          {/* Subtle pulse line divider */}
          <svg
            className="w-56 sm:w-72 h-7 mt-3 overflow-visible"
            viewBox="0 0 260 28"
            fill="none"
            aria-hidden="true"
          >
            <path
              className="q-ecg"
              d="M0 14 H88 L98 14 L106 5 L114 23 L122 3 L130 25 L138 14 H168 L174 9 L180 14 H260"
              stroke="url(#qEcgGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient id="qEcgGrad" x1="0" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#3b82f6" stopOpacity="0.1" />
                <stop offset="0.5" stopColor="#22d3ee" stopOpacity="1" />
                <stop offset="1" stopColor="#3b82f6" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>

          {/* Main title */}
          <h1
            className="q-title mt-2 px-4 text-center text-lg sm:text-2xl font-bold uppercase text-transparent bg-clip-text"
            style={{
              backgroundImage: 'linear-gradient(90deg, #e0f2fe 0%, #67e8f9 50%, #93c5fd 100%)',
              textShadow: '0 0 24px rgba(34,211,238,0.28)',
            }}
          >
            QUANTUM ANALYZER - QRMA 999
          </h1>

          {/* Smooth animated progress bar */}
          <div className="mt-5 w-48 sm:w-64 h-1 rounded-full bg-slate-800/90 overflow-hidden ring-1 ring-sky-400/20">
            <div
              className="q-bar h-full w-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #2563eb 0%, #22d3ee 60%, #34d399 100%)',
                boxShadow: '0 0 12px rgba(34,211,238,0.75)',
              }}
            />
          </div>
        </div>
      )}

      {phase === 'done' && <PWAInstallButton />}
    </main>
  );
}
