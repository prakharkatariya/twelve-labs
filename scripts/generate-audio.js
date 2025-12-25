const fs = require('fs');
const path = require('path');

// Helper to write WAV file
function writeWav(filename, durationSec, type) {
    const sampleRate = 44100;
    const numChannels = 2; // Stereo for richness
    const bitsPerSample = 16;
    const blockAlign = (numChannels * bitsPerSample) / 8;
    const byteRate = sampleRate * blockAlign;
    const dataSize = sampleRate * durationSec * blockAlign;
    const fileSize = 36 + dataSize;

    const buffer = Buffer.alloc(fileSize + 8);

    // RIFF Chunk
    buffer.write('RIFF', 0);
    buffer.writeUInt32LE(fileSize, 4);
    buffer.write('WAVE', 8);

    // fmt Chunk
    buffer.write('fmt ', 12);
    buffer.writeUInt32LE(16, 16); // Subchunk1Size
    buffer.writeUInt16LE(1, 20); // AudioFormat (PCM)
    buffer.writeUInt16LE(numChannels, 22);
    buffer.writeUInt32LE(sampleRate, 24);
    buffer.writeUInt32LE(byteRate, 28);
    buffer.writeUInt16LE(blockAlign, 32);
    buffer.writeUInt16LE(bitsPerSample, 34);

    // data Chunk
    buffer.write('data', 36);
    buffer.writeUInt32LE(dataSize, 40);

    // Waveform generation
    for (let i = 0; i < sampleRate * durationSec; i++) {
        const t = i / sampleRate;

        // Left and Right channels
        let left = 0;
        let right = 0;

        if (type === 'magical') {
            // Etherial Chords (Major 7th pad)
            // Base: C4 (261.63), E4 (329.63), G4 (392.00), B4 (493.88)
            // Added slow tremolo
            const tremolo = Math.sin(2 * Math.PI * 3 * t);

            left = Math.sin(2 * Math.PI * 261.63 * t) * 0.15 +
                Math.sin(2 * Math.PI * 392.00 * t) * 0.15 +
                Math.sin(2 * Math.PI * 1046.5 * t) * 0.05; // sparkles

            right = Math.sin(2 * Math.PI * 329.63 * t) * 0.15 +
                Math.sin(2 * Math.PI * 493.88 * t) * 0.15 +
                Math.sin(2 * Math.PI * 1318.5 * t) * 0.05; // sparkles

            // Apply slow envelope/pad effect
            left *= (0.8 + 0.2 * tremolo);
            right *= (0.8 + 0.2 * Math.cos(2 * Math.PI * 3.5 * t));

        } else if (type === 'scary') {
            // Dark Drone
            // Low oscillating drone + unpredictable crackles
            const lowLFO = Math.sin(2 * Math.PI * 0.2 * t);

            left = Math.sin(2 * Math.PI * (55 + lowLFO * 5) * t) * 0.4 +
                (Math.random() * 0.05); // noise floor

            right = Math.sin(2 * Math.PI * (57 + lowLFO * 4) * t) * 0.4 +
                Math.sin(2 * Math.PI * 110 * t) * 0.1;

        } else if (type === 'scifi') {
            // Futuristic Ambience
            // FM Synthesis: Carrier modulated by LFO
            const modIndex = 100 * Math.sin(2 * Math.PI * 0.5 * t);
            const carrier = 440;

            left = Math.sin(2 * Math.PI * (carrier + modIndex) * t) * 0.15;
            right = Math.sin(2 * Math.PI * (carrier * 1.01 + modIndex) * t) * 0.15; // Stereo detune

            // Add a "scanner" sound
            if (Math.floor(t * 2) % 4 === 0) {
                left += Math.sin(2 * Math.PI * 880 * t) * 0.1 * (1 - (t % 1));
            }

        } else if (type === 'relaxing') {
            // Ocean-ish / White Noise + Low Pad
            const noise = (Math.random() * 2 - 1) * 0.1;
            // Low pass filter approx via simple moving average over time (omitted for simple script, using low freq sines)

            left = Math.sin(2 * Math.PI * 110 * t) * 0.15 + noise * (Math.sin(2 * Math.PI * 0.2 * t) + 1);
            right = Math.sin(2 * Math.PI * 146.83 * t) * 0.15 + noise * (Math.cos(2 * Math.PI * 0.15 * t) + 1);
        }

        // Convert to 16-bit PCM
        const offset = 44 + i * 4; // 2 channels * 2 bytes
        buffer.writeInt16LE(Math.max(-32767, Math.min(32767, left * 32767)), offset);
        buffer.writeInt16LE(Math.max(-32767, Math.min(32767, right * 32767)), offset + 2);
    }

    const outputPath = path.join(__dirname, '..', 'public', 'audio', filename);
    fs.writeFileSync(outputPath, buffer);
    console.log(`Generated ${filename}`);
}

// Ensure dir exists
const dir = path.join(__dirname, '..', 'public', 'audio');
if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
}

writeWav('magical.wav', 10, 'magical');
writeWav('scary.wav', 10, 'scary');
writeWav('scifi.wav', 10, 'scifi');
writeWav('relaxing.wav', 10, 'relaxing');
