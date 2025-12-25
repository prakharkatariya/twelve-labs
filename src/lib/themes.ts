import { Wand2, Ghost, Rocket, Coffee } from "lucide-react";

export type Theme = "magical" | "scary" | "scifi" | "relaxing";

export interface ThemeConfig {
    id: Theme;
    label: string;
    icon: any;
    color: string;
    gradient: string;
    audioSrc: string; // Path to background music
}

export const themes: ThemeConfig[] = [
    {
        id: "magical",
        label: "Magical",
        icon: Wand2,
        color: "text-purple-400",
        gradient: "from-purple-900 via-purple-800 to-indigo-900",
        audioSrc: "/audio/magical.wav",
    },
    {
        id: "scary",
        label: "Scary",
        icon: Ghost,
        color: "text-red-500",
        gradient: "from-gray-900 via-red-900 to-black",
        audioSrc: "/audio/scary.wav",
    },
    {
        id: "scifi",
        label: "Sci-Fi",
        icon: Rocket,
        color: "text-cyan-400",
        gradient: "from-slate-900 via-cyan-900 to-blue-900",
        audioSrc: "/audio/scifi.wav",
    },
    {
        id: "relaxing",
        label: "Relaxing",
        icon: Coffee,
        color: "text-green-400",
        gradient: "from-teal-900 via-emerald-900 to-green-900",
        audioSrc: "/audio/relaxing.wav",
    },
];
