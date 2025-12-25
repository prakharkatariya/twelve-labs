export async function generateSpeech(text: string, apiKey: string, voiceId: string = "21m00Tcm4TlvDq8ikWAM") {
    try {
        const response = await fetch(
            `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
            {
                method: "POST",
                headers: {
                    "Accept": "audio/mpeg",
                    "Content-Type": "application/json",
                    "xi-api-key": apiKey,
                },
                body: JSON.stringify({
                    text,
                    model_id: "eleven_multilingual_v2",
                    voice_settings: {
                        stability: 0.5,
                        similarity_boost: 0.5,
                    },
                }),
            }
        );

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail?.message || "Failed to generate speech");
        }

        const arrayBuffer = await response.arrayBuffer();
        const blob = new Blob([arrayBuffer], { type: "audio/mpeg" });
        return URL.createObjectURL(blob);
    } catch (error) {
        console.error("ElevenLabs API Error:", error);
        throw error;
    }
}

export async function generateSoundEffect(text: string, apiKey: string) {
    try {
        const response = await fetch(
            `https://api.elevenlabs.io/v1/sound-generation`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "xi-api-key": apiKey,
                },
                body: JSON.stringify({
                    text,
                    duration_seconds: 10,
                    prompt_influence: 0.5
                }),
            }
        );

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail?.message || "Failed to generate sound effect");
        }

        const arrayBuffer = await response.arrayBuffer();
        const blob = new Blob([arrayBuffer], { type: "audio/mpeg" });
        return URL.createObjectURL(blob);
    } catch (error) {
        console.error("ElevenLabs Sound Gen Error:", error);
        throw error;
    }
}
