"""Build voice.wav (placed per scene), timing.json (scene starts/ends from real line lengths),
a synthesised music bed and transition sfx, then mix with ducking. Final loudness/encode is done by ffmpeg.

Run from this folder with the voice venv (needs numpy + soundfile):
    python build_audio.py <lines_dir> <out_dir>
lines_dir holds line_00.wav ... line_18.wav (OmniVoice clone, 24 kHz); out_dir gets voice.wav, music.wav, sfx.wav, mix_raw.wav
and src/timing.json is rewritten in place.
"""
import json, subprocess, sys, os
import numpy as np, soundfile as sf

SR = 44100
lines_dir, out_dir = sys.argv[1], sys.argv[2]
os.makedirs(out_dir, exist_ok=True)

IDS = ["plane", "arrive", "duomo", "park", "fast", "venice", "gelato", "swiss", "castle", "cable", "view", "como", "ferry", "pasta", "sleep", "bench", "map", "sunset", "cta"]
TAGS = {
    "plane": {"place": "FOUR DAYS · ONE FAMILY", "big": True},
    "arrive": {"day": "Day 1", "place": "MILAN", "date": "20 OCT"},
    "fast": {"day": "Day 2", "place": "VENICE", "date": "21 OCT"},
    "swiss": {"day": "Day 3", "place": "TICINO", "date": "22 OCT"},
    "como": {"day": "Day 4", "place": "LAKE COMO", "date": "23 OCT"},
}

# ---- 1. trim + resample each line with ffmpeg, read it back
voices = []
for i in range(len(IDS)):
    src = os.path.join(lines_dir, f"line_{i:02d}.wav")
    dst = os.path.join(out_dir, f"trim_{i:02d}.wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af",
                    "silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.08,areverse,highpass=f=70,acompressor=threshold=-22dB:ratio=3:attack=5:release=120",
                    "-ar", str(SR), "-ac", "1", dst], check=True)
    a, _ = sf.read(dst)
    voices.append(a.astype(np.float32))

# ---- 2. scene timing: lead-in 0.22 s, tail 0.6 s (0.2 s where the sentence runs on), minimum 2.5 s
CONTINUES = {12}  # "A ferry to Bellagio," runs into "and pasta by the water."
starts, t = [], 0.0
scenes = []
for i, a in enumerate(voices):
    d = len(a) / SR
    tail = 0.15 if i in CONTINUES else 0.42
    dur = max(2.3, 0.2 + d + tail)
    if i == len(IDS) - 1:
        dur += 1.3
    starts.append(t)
    sc = {"id": IDS[i], "start": round(t, 3), "end": round(t + dur, 3)}
    if IDS[i] in TAGS:
        sc["tag"] = TAGS[IDS[i]]
    scenes.append(sc)
    t += dur
total = round(t, 3)
json.dump({"total": total, "scenes": scenes}, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "src", "timing.json"), "w"), indent=1)

# ---- 3. voice track
voice = np.zeros(int(total * SR) + SR, dtype=np.float32)
for i, a in enumerate(voices):
    o = int((starts[i] + 0.22) * SR)
    voice[o:o + len(a)] += a
voice *= 0.9 / max(np.abs(voice).max(), 1e-6)
sf.write(os.path.join(out_dir, "voice.wav"), voice, SR)

# ---- 4. music: nylon-guitar style arpeggio + soft pad + shaker, C-G-Am-F, 92 bpm
rng = np.random.default_rng(3)
N = len(voice)
music = np.zeros(N, dtype=np.float32)
bpm = 92.0
beat = 60.0 / bpm
mid = lambda m: 440.0 * 2 ** ((m - 69) / 12)
chords = [[48, 55, 60, 64], [43, 50, 59, 62], [45, 52, 60, 64], [41, 48, 57, 60]]


def pluck(f, dur, amp=1.0):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    y = np.zeros(n, dtype=np.float32)
    for k in range(1, 9):
        y += (1.0 / k ** 1.15) * np.exp(-tt * (2.8 + 1.6 * k)) * np.sin(2 * np.pi * f * k * (1 + 0.0004 * k * k) * tt)
    y *= np.minimum(1, tt / 0.004)
    return (y * amp).astype(np.float32)


def put(buf, o, y):
    if o >= len(buf):
        return
    y = y[: len(buf) - o]
    buf[o:o + len(y)] += y


bar = 4 * beat
for b in range(int(total / bar) + 2):
    ch = chords[b % 4]
    pat = [0, 2, 3, 2, 1, 2, 3, 2]
    for s, ix in enumerate(pat):
        t0 = b * bar + s * beat / 2
        note = ch[ix] + (12 if ix == 3 else 0)
        put(music, int(t0 * SR), pluck(mid(note), 1.4, 0.55 if s % 4 == 0 else 0.36))
    put(music, int(b * bar * SR), pluck(mid(ch[0] - 12), 2.2, 0.7))
    n = int((bar + 0.6) * SR)
    tt = np.arange(n) / SR
    env = np.minimum(1, tt / 0.9) * np.minimum(1, (bar + 0.6 - tt) / 0.6)
    pad = sum(np.sin(2 * np.pi * mid(m + 12) * tt) + 0.4 * np.sin(2 * np.pi * mid(m + 12) * 2.003 * tt) for m in ch[1:]) * 0.05 * env
    put(music, int(b * bar * SR), pad.astype(np.float32))
    for s in range(1, 8, 2):
        m_ = int(0.05 * SR)
        put(music, int((b * bar + s * beat / 2) * SR), (rng.standard_normal(m_) * np.exp(-np.arange(m_) / (0.012 * SR)) * 0.05).astype(np.float32))
fi, fo = int(1.5 * SR), int(3.0 * SR)
end = int(total * SR)
music[:fi] *= np.linspace(0, 1, fi)
music[end - fo:end] *= np.linspace(1, 0, fo)
music[end:] = 0
music *= 0.32 / max(np.abs(music).max(), 1e-6)

# ---- 5. sfx: soft whoosh on each scene change, tiny pop on each day tag, a chime run on the end card
sfx = np.zeros(N, dtype=np.float32)


def whoosh(t0, dur=0.7, amp=0.22):
    n = int(dur * SR)
    X = np.fft.rfft(rng.standard_normal(n))
    fr = np.fft.rfftfreq(n, 1 / SR)
    X *= np.exp(-(((fr - 1800) / 1400) ** 2))
    y = np.fft.irfft(X, n)
    y = (y / np.abs(y).max() * np.sin(np.pi * np.linspace(0, 1, n)) ** 2.2 * amp).astype(np.float32)
    put(sfx, max(0, int((t0 - dur * 0.55) * SR)), y)


def pop(t0, f=520, amp=0.3):
    n = int(0.18 * SR)
    tt = np.arange(n) / SR
    put(sfx, int(t0 * SR), (np.sin(2 * np.pi * (f * (1 + 1.2 * np.exp(-tt * 40))) * tt) * np.exp(-tt * 22) * amp).astype(np.float32))


for i, s in enumerate(scenes):
    if i:
        whoosh(s["start"])
    if "tag" in s:
        pop(s["start"] + 0.2, 640)
cta = scenes[-1]["start"]
for dt, f in [(0.7, 784), (1.1, 988), (1.5, 1319)]:
    pop(cta + dt, f, 0.22)

# ---- 6. mix: duck music + sfx under the voice
w = int(0.18 * SR)
env = np.clip(np.convolve(np.abs(voice), np.ones(w) / w, mode="same") / 0.12, 0, 1)
env = np.convolve(env, np.ones(int(0.25 * SR)) / int(0.25 * SR), mode="same")
mix = voice + music * (1 - 0.62 * env) + sfx * (1 - 0.5 * env)
mix = mix[: int((total + 0.4) * SR)]
for name, arr in [("music", music), ("sfx", sfx), ("mix_raw", mix)]:
    sf.write(os.path.join(out_dir, name + ".wav"), arr, SR)
print("total", total, "scenes", len(scenes))
