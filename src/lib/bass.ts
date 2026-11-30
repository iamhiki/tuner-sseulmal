import { type Note, noteFromName, noteFromSemitones, type Tuning, tuningNotes } from "./notes.ts";

/**
 * 베이스 검출 범위 (Hz). 실제 기본음 범위로 좁혀야 옥타브 오검출이 줄어든다.
 * 값은 fgnass/tuner의 베이스 설정을 따른다 (B0 ≈ 30.9Hz 아래까지 여유).
 */
export const BASS_RANGE = { min: 28, max: 450 } as const;

export type TuningId = "bass-standard" | "bass-half-down";

export interface BassTuning extends Tuning {
  id: TuningId;
  /** 버튼에 쓰는 짧은 이름. */
  short: string;
  /** 음 이름을 ♭로 적는다 (하프다운은 E♭·A♭·D♭·G♭로 부르는 게 보통). */
  flats: boolean;
}

/** 표준보다 모든 줄을 반음(× 2^(-1/12)) 내린다. */
function halfDown(strings: string[]): string[] {
  return strings.map((s) => {
    const n = noteFromSemitones(noteFromName(s).semitones - 1);
    return `${n.name}${n.octave}`;
  });
}

const STANDARD_4 = ["E1", "A1", "D2", "G2"];

export const BASS_TUNINGS: BassTuning[] = [
  { id: "bass-standard", name: "4현 표준", short: "표준", flats: false, strings: STANDARD_4 },
  {
    id: "bass-half-down",
    name: "4현 하프다운",
    short: "하프다운",
    flats: true,
    strings: halfDown(STANDARD_4),
  },
];

export interface ResolvedTuning {
  id: TuningId;
  name: string;
  short: string;
  flats: boolean;
  strings: Note[];
}

function resolve(tuning: BassTuning): ResolvedTuning {
  const { id, name, short, flats } = tuning;
  return { id, name, short, flats, strings: tuningNotes(tuning) };
}

export const RESOLVED_TUNINGS: ResolvedTuning[] = BASS_TUNINGS.map(resolve);

export function findTuning(id: string | null | undefined): ResolvedTuning {
  return RESOLVED_TUNINGS.find((t) => t.id === id) ?? RESOLVED_TUNINGS[0];
}

/** MVP 기본 튜닝: E1 · A1 · D2 · G2 */
export const bassTuning: ResolvedTuning = RESOLVED_TUNINGS[0];

const FLAT_OF: Record<string, string> = {
  "C#": "D♭",
  "D#": "E♭",
  "F#": "G♭",
  "G#": "A♭",
  "A#": "B♭",
};

/** 화면에 쓸 음 이름. flats면 C#→D♭처럼 ♭로 바꾼다 (옥타브 번호는 그대로). */
export function noteName(note: Note, flats: boolean): string {
  return flats ? (FLAT_OF[note.name] ?? note.name) : note.name;
}
