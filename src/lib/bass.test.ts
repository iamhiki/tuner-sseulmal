import { describe, expect, it } from "vitest";
import { BASS_RANGE, bassTuning, findTuning, noteName, RESOLVED_TUNINGS } from "./bass.ts";

describe("bassTuning", () => {
  it("resolves 4-string standard tuning to the planned target frequencies", () => {
    const got = bassTuning.strings.map((n) => [`${n.name}${n.octave}`, Number(n.freq.toFixed(2))]);
    expect(got).toEqual([
      ["E1", 41.2],
      ["A1", 55],
      ["D2", 73.42],
      ["G2", 98],
    ]);
  });

  it("keeps every target of every tuning inside the detection range", () => {
    for (const t of RESOLVED_TUNINGS)
      for (const n of t.strings) {
        expect(n.freq).toBeGreaterThan(BASS_RANGE.min);
        expect(n.freq).toBeLessThan(BASS_RANGE.max);
      }
  });
});

describe("half-down tuning", () => {
  const half = findTuning("bass-half-down");

  it("lowers every string by one semitone (× 2^(-1/12))", () => {
    half.strings.forEach((n, i) => {
      expect(n.freq).toBeCloseTo(bassTuning.strings[i].freq * 2 ** (-1 / 12), 9);
    });
  });

  it("spells the strings with flats: E♭1 · A♭1 · D♭2 · G♭2", () => {
    const got = half.strings.map((n) => [
      `${noteName(n, half.flats)}${n.octave}`,
      Number(n.freq.toFixed(2)),
    ]);
    expect(got).toEqual([
      ["E♭1", 38.89],
      ["A♭1", 51.91],
      ["D♭2", 69.3],
      ["G♭2", 92.5],
    ]);
  });

  it("falls back to standard for unknown ids", () => {
    expect(findTuning("nope").id).toBe("bass-standard");
    expect(findTuning(null).id).toBe("bass-standard");
  });

  it("keeps natural names as they are and leaves sharps alone in standard", () => {
    expect(noteName(bassTuning.strings[0], true)).toBe("E");
    expect(noteName(half.strings[0], false)).toBe("D#");
  });
});
