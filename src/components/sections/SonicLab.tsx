'use client';

import React from 'react';
import { Metadata } from '@/components/ui/typography';
import AudioScapesList from './audio/AudioScapesList';
import { useAppStore } from '@/lib/store';
import TransitionLink from '@/components/layout/TransitionLink';

export interface SonicLabTrack {
  _id?: string;
  title?: string;
  url?: string;
  duration?: string;
  category?: string;
}

export default function SonicLab({ tracks }: { tracks: SonicLabTrack[] }) {
  const setCursorType = useAppStore((state) => state.setCursorType);

  return (
    <section className="relative min-h-screen bg-obsidian py-16 px-8 md:px-24">
      <div className="max-w-7xl mx-auto h-full flex flex-col justify-center">
        <Metadata className="mb-8">03 / The Sonic Lab</Metadata>
        <h2 className="text-h1 mb-16 text-silver">Audio<br/>Scapes</h2>
        
        <AudioScapesList tracks={tracks} />

        <div className="mt-24 flex justify-center">
          <TransitionLink 
            href="/audio"
            className="border border-silver/20 hover:border-silver/60 text-silver hover:text-white px-8 py-3 rounded-full text-xs font-mono uppercase tracking-widest transition-all duration-300"
            onMouseEnter={() => setCursorType('view')}
            onMouseLeave={() => setCursorType('default')}
          >
            Explore More Audio Scapes
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
