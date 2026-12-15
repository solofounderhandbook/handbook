// In-browser quiz. No accounts, nothing sent anywhere: the score lives in this page only.
import { useState } from 'preact/hooks';

type Q = { q: string; options: string[]; answer: number; explain: string };

export default function Quiz({ questions, id }: { questions: Q[]; id: string }) {
  const [picked, setPicked] = useState<(number | null)[]>(questions.map(() => null));
  const answered = picked.filter((p) => p !== null).length;
  const right = picked.filter((p, i) => p === questions[i].answer).length;

  return (
    <div class="quiz">
      {questions.map((q, i) => (
        <fieldset key={i}>
          <legend>
            {i + 1}. {q.q}
          </legend>
          {q.options.map((opt, j) => {
            const chosen = picked[i] === j;
            const show = picked[i] !== null;
            const cls = show && j === q.answer ? 'right' : chosen ? 'wrong' : '';
            return (
              <label class={cls} key={j}>
                <input
                  type="radio"
                  name={`${id}-q${i}`}
                  checked={chosen}
                  disabled={show}
                  onChange={() => setPicked(picked.map((p, k) => (k === i ? j : p)))}
                />{' '}
                {opt}
              </label>
            );
          })}
          {picked[i] !== null && <p class="explain">{q.explain}</p>}
        </fieldset>
      ))}
      <p class="muted" aria-live="polite">
        {answered === questions.length
          ? `You got ${right} of ${questions.length}. ${right === questions.length ? 'Nice work.' : 'Re-read the steps above for the ones you missed.'}`
          : `${answered} of ${questions.length} answered.`}
      </p>
      {answered > 0 && (
        <button class="btn secondary" type="button" onClick={() => setPicked(questions.map(() => null))}>
          Try again
        </button>
      )}
    </div>
  );
}
