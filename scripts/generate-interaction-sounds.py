"""Generate tiny, original PCM sound effects for AMAON UI interactions."""

import math
import struct
import wave
from pathlib import Path


OUTPUT = Path(__file__).resolve().parents[1] / "public" / "sounds"
OUTPUT.mkdir(parents=True, exist_ok=True)
RATE = 22050


def make_sound(name: str, duration: float, start_hz: float, end_hz: float, level: float) -> None:
    frames = bytearray()
    phase = 0.0
    total = int(RATE * duration)
    for index in range(total):
        progress = index / total
        frequency = start_hz + (end_hz - start_hz) * progress
        phase += 2 * math.pi * frequency / RATE
        attack = min(1.0, index / (RATE * 0.004))
        release = (1.0 - progress) ** 2.2
        value = level * attack * release * (
            math.sin(phase) * 0.8 + math.sin(phase * 2) * 0.2
        )
        frames.extend(struct.pack("<h", round(value * 32767)))
    with wave.open(str(OUTPUT / f"{name}.wav"), "wb") as sound:
        sound.setnchannels(1)
        sound.setsampwidth(2)
        sound.setframerate(RATE)
        sound.writeframes(frames)


make_sound("type", 0.09, 660, 480, 0.48)
make_sound("select", 0.15, 420, 720, 0.53)
make_sound("open", 0.24, 320, 820, 0.58)
