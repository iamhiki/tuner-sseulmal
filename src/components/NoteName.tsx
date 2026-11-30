import { noteName } from "../lib/bass.ts";
import type { Note } from "../lib/notes.ts";

/**
 * 음 이름 (옥타브 빼고). ♭은 숫자 글꼴(Fredoka)에 없어 대체 글꼴로 그려지는데, 글꼴마다 폭이
 * 제각각이라 고정 폭 칸에 넣는다: 어떤 기기에서도 E♭1·A♭1 폭이 같아서 음이 바뀌어도 옆이 밀리지 않게.
 */
export function NoteName({ note, flats }: { note: Note; flats: boolean }) {
  const name = noteName(note, flats);
  if (!name.endsWith("♭")) return <>{name}</>;
  return (
    <>
      {name.slice(0, -1)}
      <span class="acc">♭</span>
    </>
  );
}
