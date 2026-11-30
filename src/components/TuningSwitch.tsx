import { useRef } from "preact/hooks";
import type { ResolvedTuning, TuningId } from "../lib/bass.ts";
import { NoteName } from "./NoteName.tsx";

/**
 * 튜닝 고르기 (표준 / 하프다운) + "?" 하프다운 설명.
 * 설명은 <dialog>로 화면 위에 띄워서, 열고 닫아도 튜너 판 높이가 바뀌지 않는다.
 */
export function TuningSwitch({
  tunings,
  current,
  onChange,
}: {
  tunings: ResolvedTuning[];
  current: ResolvedTuning;
  onChange: (id: TuningId) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const half = tunings.find((t) => t.id === "bass-half-down");
  return (
    <div class="tuning">
      <fieldset class="seg">
        <legend class="cap">튜닝</legend>
        {tunings.map((t) => (
          <button
            type="button"
            key={t.id}
            aria-pressed={t.id === current.id}
            onClick={() => onChange(t.id)}
          >
            <b>{t.short}</b>
            <span class="num">
              {t.strings.map((n) => (
                <span key={n.semitones}>
                  <NoteName note={n} flats={t.flats} />
                </span>
              ))}
            </span>
          </button>
        ))}
      </fieldset>
      <button
        type="button"
        class="qmark"
        aria-haspopup="dialog"
        aria-label="하프다운 튜닝이 뭐예요?"
        onClick={() => dialog.current?.showModal()}
      >
        <span aria-hidden="true">?</span>
      </button>

      {/* biome-ignore lint/a11y/useKeyWithClickEvents: 키보드는 <dialog>가 기본으로 Esc로 닫는다. 바깥 누르기는 마우스·터치용 */}
      <dialog
        ref={dialog}
        class="help"
        aria-labelledby="help-title"
        onClick={(e) => {
          // 바깥(배경)을 누르면 닫힌다
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <div class="help-in">
          <h2 id="help-title">하프다운 튜닝이 뭐예요?</h2>
          <p>
            모든 줄을 <b>반음(100¢)씩 내려서</b> 맞추는 튜닝이에요. 줄 사이 간격은 표준과 같아서
            운지는 그대로, 소리만 전부 반음 낮아져요.
          </p>
          {half && (
            <table class="num">
              <thead>
                <tr>
                  <th scope="row">표준</th>
                  {tunings[0].strings.map((n) => (
                    <td key={n.semitones}>
                      <NoteName note={n} flats={false} />
                      <small>{n.freq.toFixed(2)}</small>
                    </td>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">하프다운</th>
                  {half.strings.map((n) => (
                    <td key={n.semitones}>
                      <NoteName note={n} flats />
                      <small>{n.freq.toFixed(2)}</small>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}
          <ul>
            <li>
              <b>왜 내려요?</b> 소리가 더 묵직하고 어두워지고, 줄 장력이 줄어 손가락이 덜 힘들어요.
              보컬 음역에 맞춰 곡 전체 키를 낮출 때도 써요.
            </li>
            <li>
              <b>어디서 많이 써요?</b> 록·메탈·그런지·블루스. 지미 헨드릭스, 스티비 레이 본, 건즈 앤
              로지스 같은 밴드 곡을 따라 칠 때 자주 만나요.
            </li>
            <li>
              <b>맞출 때 팁</b> 목표보다 살짝 더 풀었다가 감아 올리며 맞추면 줄이 덜 풀려요. 장력이
              줄어서 줄이 프렛에 닿아 지잉 소리(버징)가 나면 넥이나 줄 높이 조정이 필요할 수 있어요.
            </li>
          </ul>
          <form method="dialog">
            <button type="submit" class="btn">
              알겠어요
            </button>
          </form>
        </div>
      </dialog>
    </div>
  );
}
