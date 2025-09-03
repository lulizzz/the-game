'use client';

import { useState } from 'react';
import { Component as AnimatedBackground } from '@/components/ui/raycast-animated-background';
import { DetectiveBoard } from '@/components/ui/detective-board';

export default function Home() {
  const [gameStarted, setGameStarted] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <AnimatedBackground />
      </div>

      {/* Detective Board Overlay */}
      <DetectiveBoard isActive={gameStarted} />

      {/* Start Button */}
      {!gameStarted && (
        <div className="fixed inset-0 flex items-center justify-center z-10">
          <button
            onClick={() => setGameStarted(true)}
            className="px-8 py-4 bg-white/90 backdrop-blur text-black text-xl font-bold rounded-lg shadow-2xl hover:bg-white transition-all transform hover:scale-105"
          >
            Iniciar
          </button>
        </div>
      )}
    </main>
  );
}
