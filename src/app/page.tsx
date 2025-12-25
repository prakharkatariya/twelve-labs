"use client";

import { ThemeSelector } from "@/components/ThemeSelector";
import { InputSection } from "@/components/InputSection";
import { SettingsDialog } from "@/components/SettingsDialog";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden selection:bg-primary/30">
      <SettingsDialog />

      {/* Background Mesh (Using CSS from globals for now as placeholder for real image generation) */}
      <div className="fixed inset-0 bg-grid-small-white/[0.05] pointer-events-none" />
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 py-20">
        <div className="max-w-6xl mx-auto px-4 text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-purple-200 mb-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            AI Voiceover Generation v1.0
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white/90 to-white/50 animate-in fade-in slide-in-from-bottom-6 duration-700">
            Twelve Labs
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
            Create cinematic audio experiences. <br className="hidden md:block" />
            <span className="text-white/80">Select a theme, record your voice, and let AI do the rest.</span>
          </p>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
          <ThemeSelector />
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
          <InputSection />
        </div>
      </div>
    </main>
  );
}
