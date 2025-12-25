"use client";

import { useState } from "react";
import { X, Sparkles, Wand2 } from "lucide-react";

interface PromptEditorProps {
    isOpen: boolean;
    onClose: () => void;
    onGenerate: (prompt: string) => void;
    currentPrompt: string;
    themeLabel: string;
    isGenerating: boolean;
}

export function PromptEditor({ isOpen, onClose, onGenerate, currentPrompt, themeLabel, isGenerating }: PromptEditorProps) {
    const [prompt, setPrompt] = useState(currentPrompt);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-lg bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Wand2 className="w-5 h-5 text-primary" />
                        Customize {themeLabel}
                    </h2>
                    <button onClick={onClose} className="text-white/50 hover:text-white">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-white/80">Describe your atmosphere</label>
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="E.g. A cyberpunk city in the rain with neon lights humming..."
                            className="w-full h-32 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none"
                            autoFocus
                        />
                        <p className="text-xs text-white/40">
                            The AI will generate a unique soundscape based on this description.
                        </p>
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 text-sm text-white/60 hover:text-white transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={() => onGenerate(prompt)}
                            disabled={isGenerating || !prompt.trim()}
                            className="px-6 py-2 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Sparkles className="w-4 h-4" />
                            {isGenerating ? "Generating..." : "Generate Atmosphere"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
