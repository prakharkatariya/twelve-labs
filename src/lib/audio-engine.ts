import { Theme, themes } from "@/lib/themes";

export class AudioEngine {
    private audioContext: AudioContext | null = null;
    private voiceSource: AudioBufferSourceNode | null = null;
    private bgSource: AudioBufferSourceNode | null = null;
    private isPlaying: boolean = false;

    constructor() {
        if (typeof window !== "undefined") {
            const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
            this.audioContext = new AudioContextClass();
        }
    }

    private async loadAudio(url: string): Promise<AudioBuffer> {
        if (!this.audioContext) throw new Error("AudioContext not initialized");

        console.log(`[AudioEngine] Loading audio from: ${url}`);
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`Fetch failed: ${response.statusText}`);
            const arrayBuffer = await response.arrayBuffer();
            const decoded = await this.audioContext.decodeAudioData(arrayBuffer);
            console.log(`[AudioEngine] Successfully decoded ${url}`);
            return decoded;
        } catch (error) {
            console.error(`[AudioEngine] Error loading/decoding ${url}:`, error);
            throw error;
        }
    }

    // Generate a fallback drone if file fails
    private createFallbackBuffer(type: Theme): AudioBuffer {
        if (!this.audioContext) throw new Error("No Context");

        const duration = 5; // 5 seconds loop
        const sampleRate = this.audioContext.sampleRate;
        const frameCount = sampleRate * duration;
        const buffer = this.audioContext.createBuffer(2, frameCount, sampleRate);

        for (let channel = 0; channel < 2; channel++) {
            const nowBuff = buffer.getChannelData(channel);
            for (let i = 0; i < frameCount; i++) {
                const t = i / sampleRate;
                // Simple drone generation
                if (type === 'magical') {
                    nowBuff[i] = Math.sin(2 * Math.PI * 440 * t) * 0.1 + Math.sin(2 * Math.PI * 554 * t) * 0.1;
                } else if (type === 'scary') {
                    nowBuff[i] = Math.random() * 0.1 + Math.sin(2 * Math.PI * 50 * t) * 0.2;
                } else {
                    nowBuff[i] = Math.sin(2 * Math.PI * 220 * t) * 0.1;
                }
            }
        }
        console.log(`[AudioEngine] Created fallback buffer for ${type}`);
        return buffer;
    }

    async play(voiceUrl: string, themeId: Theme, onEnded: () => void, backgroundOverride?: string) {
        if (!this.audioContext) return;

        if (this.audioContext.state === "suspended") {
            await this.audioContext.resume();
        }

        this.stop();

        const theme = themes.find((t) => t.id === themeId);
        if (!theme) return;

        try {
            console.log("[AudioEngine] Starting Play Sequence");

            // 1. Load Voice
            const voiceBuffer = await this.loadAudio(voiceUrl);

            // 2. Load Background (or fallback)
            let bgBuffer: AudioBuffer;
            try {
                const bgUrl = backgroundOverride || theme.audioSrc;
                bgBuffer = await this.loadAudio(bgUrl);
            } catch (e) {
                console.warn("[AudioEngine] Failed to load background file. Generating fallback.");
                bgBuffer = this.createFallbackBuffer(themeId);
            }

            // 3. Setup Voice Node
            this.voiceSource = this.audioContext.createBufferSource();
            this.voiceSource.buffer = voiceBuffer;

            // Voice Chain: Source -> Gain -> Destination
            const voiceGain = this.audioContext.createGain();
            voiceGain.gain.value = 1.0;
            this.voiceSource.connect(voiceGain);
            voiceGain.connect(this.audioContext.destination);

            // 4. Setup Background Node
            this.bgSource = this.audioContext.createBufferSource();
            this.bgSource.buffer = bgBuffer;
            this.bgSource.loop = true;

            // BG Chain: Source -> Gain -> Destination
            const bgGain = this.audioContext.createGain();
            bgGain.gain.value = 0.4; // 40% volume for background

            this.bgSource.connect(bgGain);
            bgGain.connect(this.audioContext.destination);

            // 5. Start Playback
            this.bgSource.start(0); // Start BG immediately
            this.voiceSource.start(0); // Start voice immediately
            this.isPlaying = true;

            // 6. Cleanup
            this.voiceSource.onended = () => {
                console.log("[AudioEngine] Voice ended. Fading out background.");

                // Fade out background over 2 seconds
                const now = this.audioContext!.currentTime;
                bgGain.gain.setValueAtTime(bgGain.gain.value, now);
                bgGain.gain.linearRampToValueAtTime(0, now + 2);

                this.bgSource?.stop(now + 2.1);

                setTimeout(() => {
                    this.isPlaying = false;
                    onEnded();
                }, 2100);
            };

        } catch (error) {
            console.error("[AudioEngine] Fatal playback error:", error);
            onEnded();
        }
    }

    stop() {
        if (this.voiceSource) {
            try { this.voiceSource.stop(); } catch (e) { }
            this.voiceSource = null;
        }
        if (this.bgSource) {
            try { this.bgSource.stop(); } catch (e) { }
            this.bgSource = null;
        }
        this.isPlaying = false;
    }
}

export const audioEngine = new AudioEngine();
