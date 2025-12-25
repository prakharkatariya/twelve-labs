"use client";

import { useApp } from "@/components/providers/app-provider";
import { themes } from "@/lib/themes";
import { cn } from "@/lib/utils";
import { Check, Music2, Sparkles, Loader2, RefreshCw } from "lucide-react";
import { generateSoundEffect } from "@/lib/elevenlabs";
import { useState, useEffect } from "react";
import { PromptEditor } from "./PromptEditor";

export function ThemeSelector() {
    const { currentTheme, setTheme, apiKey, setCustomBackground, customBackgrounds, setCustomPrompt, customPrompts } = useApp();
    const [generatingId, setGeneratingId] = useState<string | null>(null);
    const [editingTheme, setEditingTheme] = useState<any>(null);

    // Auto-generate logic
    useEffect(() => {
        const autoGenerate = async () => {
            // Only auto-generate if we have an API key and the current theme has no custom background yet.
            if (apiKey && !customBackgrounds[currentTheme] && generatingId !== currentTheme) {
                const theme = themes.find(t => t.id === currentTheme);
                if (theme) {
                    setGeneratingId(currentTheme);
                    try {
                        const prompt = `High quality immersive ${theme.label} background ambience, cinematic, detailed, loopable`;
                        // Set a default prompt so it's editable later, but don't overwrite if one exists
                        if (!customPrompts[currentTheme]) setCustomPrompt(currentTheme, prompt);

                        const url = await generateSoundEffect(prompt, apiKey);
                        setCustomBackground(currentTheme, url);
                    } catch (error) {
                        console.error("Auto-generation failed:", error);
                    } finally {
                        setGeneratingId(null);
                    }
                }
            }
        }

        // Debounce slightly to avoid rapid switching causing issues
        const timer = setTimeout(autoGenerate, 500);
        return () => clearTimeout(timer);

    }, [currentTheme, apiKey, customBackgrounds, setCustomBackground, generatingId, customPrompts, setCustomPrompt]);


    const openEditor = (e: React.MouseEvent, theme: any) => {
        e.stopPropagation();
        setEditingTheme(theme);
    };

    const handleCustomGenerate = async (prompt: string) => {
        if (!editingTheme || !apiKey) return;

        setGeneratingId(editingTheme.id);
        const themeId = editingTheme.id;
        setEditingTheme(null); // close dialog

        if (currentTheme !== themeId) setTheme(themeId);
        setCustomPrompt(themeId, prompt);

        try {
            const url = await generateSoundEffect(prompt, apiKey);
            setCustomBackground(themeId, url);
        } catch (error: any) {
            alert("Error generating sound: " + error.message);
        } finally {
            setGeneratingId(null);
        }
    };

    return (
        <div className="w-full max-w-6xl mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-primary/10 rounded-lg">
                    <Music2 className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-white">Select Atmosphere</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {themes.map((theme) => {
                    const Icon = theme.icon;
                    const isSelected = currentTheme === theme.id;
                    const isGenerating = generatingId === theme.id;
                    const hasCustom = !!customBackgrounds[theme.id];

                    return (
                        <div key={theme.id} className="relative group">
                            <button
                                onClick={() => setTheme(theme.id)}
                                className={cn(
                                    "relative w-full h-56 rounded-3xl transition-all duration-500 overflow-hidden text-left border flex flex-col justify-between",
                                    isSelected
                                        ? "border-primary/50 shadow-[0_0_30px_-5px_var(--primary)] scale-[1.02]"
                                        : "border-white/5 hover:border-white/20 hover:scale-[1.01]"
                                )}
                            >
                                {/* Background Image/Gradient */}
                                <div
                                    className={cn(
                                        "absolute inset-0 bg-gradient-to-br transition-opacity duration-500",
                                        theme.gradient,
                                        isSelected ? "opacity-20" : "opacity-5 group-hover:opacity-10"
                                    )}
                                />

                                {/* Glass Effect Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />

                                <div className="relative z-10 w-full h-full p-6 flex flex-col justify-between">
                                    <div className="w-full flex justify-between items-start">
                                        <div
                                            className={cn(
                                                "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500",
                                                isSelected
                                                    ? "bg-primary text-white shadow-lg shadow-primary/25"
                                                    : "bg-white/5 text-muted-foreground group-hover:bg-white/10 group-hover:text-white"
                                            )}
                                        >
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        {/* Status Indicators */}
                                        <div className="flex gap-2">
                                            {isGenerating && (
                                                <div className="bg-primary/20 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1.5 animate-in fade-in">
                                                    <Loader2 className="w-3 h-3 text-primary animate-spin" />
                                                    <span className="text-[10px] font-medium text-primary">Creating...</span>
                                                </div>
                                            )}
                                            {isSelected && !isGenerating && (
                                                <div className="bg-primary p-1.5 rounded-full animate-in zoom-in">
                                                    <Check className="w-3 h-3 text-white" />
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <h3 className={cn(
                                            "text-xl font-bold transition-colors duration-300",
                                            isSelected ? "text-white" : "text-muted-foreground group-hover:text-white"
                                        )}>
                                            {theme.label}
                                        </h3>
                                        <p className="text-sm text-muted-foreground/60 line-clamp-1">
                                            {isGenerating ? "Generating AI Ambience..." : hasCustom ? "AI Generated Ambience" : "Default Ambience"}
                                        </p>
                                    </div>
                                </div>
                            </button>

                            {/* Manual Regenerate / Customize Button */}
                            {isSelected && !isGenerating && hasCustom && (
                                <div className="absolute top-4 right-4 z-20">
                                    <button
                                        onClick={(e) => openEditor(e, theme)}
                                        className="p-2 bg-black/50 hover:bg-primary text-white/50 hover:text-white rounded-full backdrop-blur-md border border-white/10 transition-all opacity-0 group-hover:opacity-100"
                                        title="Customize AI Atmosphere"
                                    >
                                        <Sparkles className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <PromptEditor
                isOpen={!!editingTheme}
                onClose={() => setEditingTheme(null)}
                onGenerate={handleCustomGenerate}
                currentPrompt={editingTheme ? (customPrompts[editingTheme.id] || "") : ""}
                themeLabel={editingTheme?.label || ""}
                isGenerating={!!generatingId}
            />
        </div>
    );
}
