"use client";

import { useState } from "react";
import { Settings, X } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { cn } from "@/lib/utils";

export function SettingsDialog() {
    const [isOpen, setIsOpen] = useState(false);
    const { apiKey, setApiKey } = useApp();
    const [tempKey, setTempKey] = useState(apiKey);

    const handleSave = () => {
        setApiKey(tempKey);
        setIsOpen(false);
    };

    return (
        <>
            <button
                onClick={() => {
                    setTempKey(apiKey);
                    setIsOpen(true);
                }}
                className="fixed top-6 right-6 z-50 p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 backdrop-blur-md transition-all"
                title="Settings"
            >
                <Settings className="w-6 h-6 text-white/80" />
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
                    <div className="relative w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-white">Application Settings</h2>
                            <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-white/80">ElevenLabs API Key</label>
                                <input
                                    type="password"
                                    value={tempKey}
                                    onChange={(e) => setTempKey(e.target.value)}
                                    placeholder="sk_..."
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                                />
                                <p className="text-xs text-white/40">
                                    Required for AI Text-to-Speech generation.
                                    <a href="https://elevenlabs.io/api" target="_blank" rel="noreferrer" className="text-primary hover:underline ml-1">
                                        Get a key here
                                    </a>
                                </p>
                            </div>

                            <div className="pt-4 flex justify-end">
                                <button
                                    onClick={handleSave}
                                    className="px-6 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition-colors"
                                >
                                    Save Settings
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
