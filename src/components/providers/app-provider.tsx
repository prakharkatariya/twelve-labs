"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { Theme, themes } from "@/lib/themes";

interface AppContextType {
    currentTheme: Theme;
    setTheme: (theme: Theme) => void;
    backgroundVolume: number;
    setBackgroundVolume: (volume: number) => void;
    voiceVolume: number;
    setVoiceVolume: (volume: number) => void;
    apiKey: string;
    setApiKey: (key: string) => void;
    customBackgrounds: Record<string, string>;
    setCustomBackground: (themeId: string, url: string) => void;
    customPrompts: Record<string, string>;
    setCustomPrompt: (themeId: string, prompt: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
    const [currentTheme, setCurrentTheme] = useState<Theme>("magical");
    const [backgroundVolume, setBackgroundVolume] = useState(0.5);
    const [voiceVolume, setVoiceVolume] = useState(1.0);
    const [apiKey, setApiKey] = useState<string>("");
    const [customBackgrounds, setCustomBackgrounds] = useState<Record<string, string>>({});
    const [customPrompts, setCustomPrompts] = useState<Record<string, string>>({});

    // Load key from storage on mount
    useEffect(() => {
        if (typeof window !== "undefined") {
            const stored = localStorage.getItem("elevenlabs_api_key");
            if (stored) setApiKey(stored);
        }
    }, []);

    const saveApiKey = (key: string) => {
        setApiKey(key);
        if (typeof window !== "undefined") {
            localStorage.setItem("elevenlabs_api_key", key);
        }
    };

    const setTheme = (theme: Theme) => {
        setCurrentTheme(theme);
    };

    const setCustomBackground = (themeId: string, url: string) => {
        setCustomBackgrounds(prev => ({
            ...prev,
            [themeId]: url
        }));
    };

    const setCustomPrompt = (themeId: string, prompt: string) => {
        setCustomPrompts(prev => ({
            ...prev,
            [themeId]: prompt
        }));
    };

    return (
        <AppContext.Provider
            value={{
                currentTheme,
                setTheme,
                backgroundVolume,
                setBackgroundVolume,
                voiceVolume,
                setVoiceVolume,
                apiKey,
                setApiKey: saveApiKey,
                customBackgrounds,
                setCustomBackground,
                customPrompts,
                setCustomPrompt,
            }}
        >
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error("useApp must be used within an AppProvider");
    }
    return context;
}
