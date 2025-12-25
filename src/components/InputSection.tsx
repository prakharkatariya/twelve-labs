"use client";

import { useState, useEffect } from "react";
import { Mic, Type, Play, StopCircle, Sparkles, Wand2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAudioRecorder } from "@/hooks/use-audio-recorder";
import { useApp } from "@/components/providers/app-provider";
import { generateSpeech } from "@/lib/elevenlabs";

type InputMode = "text" | "voice";

export function InputSection() {
    const [mode, setMode] = useState<InputMode>("text");
    const [text, setText] = useState("");
    const { isRecording: recorderIsRecording, startRecording, stopRecording, audioUrl: recordedUrl } = useAudioRecorder();
    const { currentTheme, apiKey, customBackgrounds } = useApp();
    const [isPlaying, setIsPlaying] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [bars, setBars] = useState<number[]>([]);
    const [generatedAudioUrl, setGeneratedAudioUrl] = useState<string | null>(null);

    // Simulation for visualizer
    useEffect(() => {
        if (recorderIsRecording || isPlaying || isGenerating) {
            const interval = setInterval(() => {
                setBars(Array.from({ length: 20 }, () => Math.random() * 100));
            }, 100);
            return () => clearInterval(interval);
        } else {
            setBars(Array.from({ length: 20 }, () => 10)); // idle state
        }
    }, [recorderIsRecording, isPlaying, isGenerating]);


    const handleGenerate = async () => {
        const bgOverride = customBackgrounds[currentTheme];

        if (mode === "text") {
            if (!apiKey) {
                alert("Please add your ElevenLabs API Key in Settings (Top Right) to use Text-to-Speech.");
                return;
            }
            if (!text.trim()) {
                alert("Please enter some text!");
                return;
            }

            try {
                setIsGenerating(true);
                const audioUrl = await generateSpeech(text, apiKey);
                setGeneratedAudioUrl(audioUrl);

                setIsPlaying(true);
                const { audioEngine } = await import('@/lib/audio-engine');
                audioEngine.play(audioUrl, currentTheme, () => setIsPlaying(false), bgOverride);
            } catch (error: any) {
                alert("Error generating speech: " + error.message);
            } finally {
                setIsGenerating(false);
            }

        } else {
            if (recordedUrl) {
                setIsPlaying(true);
                const { audioEngine } = await import('@/lib/audio-engine');
                audioEngine.play(recordedUrl, currentTheme, () => setIsPlaying(false), bgOverride);
            } else {
                alert("Please record something first!");
            }
        }
    };

    const handleMicClick = () => {
        if (recorderIsRecording) {
            stopRecording();
        } else {
            startRecording();
        }
    };

    return (
        <div className="w-full max-w-6xl mx-auto px-4 mt-12 pb-20">
            <div className="relative glass-morphism rounded-[2.5rem] overflow-hidden shadow-2xl">
                <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

                <div className="flex flex-col md:flex-row h-full">
                    {/* Sidebar / Mode Switcher */}
                    <div className="w-full md:w-64 bg-black/20 backdrop-blur-md p-6 border-b md:border-b-0 md:border-r border-white/5 flex flex-row md:flex-col gap-4">
                        <button
                            onClick={() => setMode("text")}
                            className={cn(
                                "flex-1 flex items-center gap-3 px-6 py-4 rounded-2xl transition-all duration-300 group text-left",
                                mode === "text"
                                    ? "bg-primary text-white shadow-lg shadow-primary/25"
                                    : "hover:bg-white/5 text-muted-foreground hover:text-white"
                            )}
                        >
                            <Type className="w-5 h-5" />
                            <div className="hidden md:block">
                                <div className="font-semibold">Text Script</div>
                                <div className="text-xs opacity-70">AI Text-to-Speech</div>
                            </div>
                        </button>
                        <button
                            onClick={() => setMode("voice")}
                            className={cn(
                                "flex-1 flex items-center gap-3 px-6 py-4 rounded-2xl transition-all duration-300 group text-left",
                                mode === "voice"
                                    ? "bg-primary text-white shadow-lg shadow-primary/25"
                                    : "hover:bg-white/5 text-muted-foreground hover:text-white"
                            )}
                        >
                            <Mic className="w-5 h-5" />
                            <div className="hidden md:block">
                                <div className="font-semibold">Voice Record</div>
                                <div className="text-xs opacity-70">Use your own voice</div>
                            </div>
                        </button>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 p-8 md:p-12 relative min-h-[500px] flex flex-col">
                        {mode === "text" ? (
                            <div className="relative flex-1 group">
                                <div className="absolute inset-0 bg-primary/5 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                <textarea
                                    value={text}
                                    onChange={(e) => setText(e.target.value)}
                                    placeholder={apiKey ? "Type your magical script here..." : "Please configure your ElevenLabs API Key in Settings to enable this feature."}
                                    disabled={!apiKey}
                                    className="relative z-10 w-full h-full bg-transparent border-none resize-none focus:ring-0 text-xl md:text-2xl font-light placeholder:text-muted-foreground/30 p-4 leading-relaxed scrollbar-hide focus:outline-none text-white/90 disabled:opacity-50 disabled:cursor-not-allowed"
                                    autoFocus
                                />
                            </div>
                        ) : (
                            <div className="flex-1 flex flex-col items-center justify-center gap-12">
                                <div className="relative group">
                                    {/* Rings */}
                                    <div className={cn("absolute inset-0 rounded-full bg-primary/20 blur-2xl transition-all duration-300", recorderIsRecording ? "scale-150 opacity-100" : "scale-50 opacity-0")} />

                                    <button
                                        onClick={handleMicClick}
                                        className={cn(
                                            "relative w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 z-20 border-[6px]",
                                            recorderIsRecording
                                                ? "bg-red-500 border-red-600 shadow-[0_0_50px_-10px_rgba(239,68,68,0.5)] scale-110"
                                                : "bg-gradient-to-br from-gray-800 to-black border-white/10 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_-5px_var(--primary)] text-white/50 group-hover:text-white"
                                        )}
                                    >
                                        {recorderIsRecording ? (
                                            <StopCircle className="w-12 h-12 text-white fill-current animate-pulse" />
                                        ) : (
                                            <Mic className="w-12 h-12" />
                                        )}
                                    </button>
                                </div>

                                {/* Visualizer */}
                                <div className="h-16 flex items-end justify-center gap-1">
                                    {bars.map((height, i) => (
                                        <div
                                            key={i}
                                            className={cn(
                                                "w-1.5 rounded-full transition-all duration-75",
                                                recorderIsRecording || isPlaying ? "bg-primary" : "bg-white/10"
                                            )}
                                            style={{ height: `${Math.max(10, height)}%` }}
                                        />
                                    ))}
                                </div>

                                <div className="text-center">
                                    <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
                                        {recorderIsRecording ? "Listening..." : "Click to Record"}
                                    </h3>
                                </div>
                            </div>
                        )}

                        {/* Footer Action */}
                        <div className="mt-8 flex justify-end">
                            <button
                                onClick={handleGenerate}
                                disabled={isPlaying || isGenerating || (mode === 'voice' && !recordedUrl && !recorderIsRecording)}
                                className="group relative px-10 py-5 bg-white text-black rounded-2xl font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] min-w-[200px]"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                                <span className="flex items-center justify-center gap-3">
                                    {isGenerating ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : isPlaying ? (
                                        <StopCircle className="w-5 h-5 animate-spin-slow" />
                                    ) : (
                                        <Wand2 className="w-5 h-5 text-purple-600" />
                                    )}
                                    {isGenerating ? "Generating..." : isPlaying ? "Playing Mix..." : "Generate Magic"}
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
