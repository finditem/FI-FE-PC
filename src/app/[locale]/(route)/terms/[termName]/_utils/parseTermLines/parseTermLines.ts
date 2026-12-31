import { TERM_ITEM_PATTERN } from "@/constants/TERM_CONTENTS";

interface TermLine {
  /** 번호 항목 표시를 뺀 글자. 빈 줄이면 빈 문자열입니다. */
  text: string;
  /** 번호 항목의 깊이. 0은 번호가 없는 줄, 1은 `1.`, 2는 `a.` 항목입니다. */
  level: number;
  /** 항목 앞에 붙일 번호. 번호가 없는 줄이면 빈 문자열입니다. */
  marker: string;
  /** 바로 윗줄도 번호 항목인지 여부. 시안대로 항목끼리만 간격을 띄우는 데 씁니다. */
  isAfterItem: boolean;
}

/**
 * 약관 전문을 줄로 나누고, 번호 항목 표시(`#. `, `##. `)가 있는 줄에 번호를 매깁니다.
 *
 * @remarks
 * - `1.` 번호는 빈 줄을 만나면(조항이 바뀌면) 처음부터 다시 매기고, `a.` 번호는 위 단계 항목이 바뀌면 다시 매깁니다.
 * - 항목 사이에 번호 없는 줄(예: `→ 경고 1회`)이 끼어도 번호는 이어집니다.
 *
 * @param content - `TERM_CONTENTS`의 약관 전문
 *
 * @returns 화면에 그릴 줄 목록
 *
 * @author jikwon
 *
 * @example
 * ```ts
 * parseTermLines("제1조\n\n#. 첫 항목\n##. 하위 항목").map(({ marker }) => marker);
 * // ["", "", "1.", "a."]
 * ```
 */
export const parseTermLines = (content: string): TermLine[] => {
  let itemCount = 0;
  let subItemCount = 0;
  let prevLevel = 0;

  return content.split("\n").map((line) => {
    const text = line.replace(TERM_ITEM_PATTERN, "");
    const level = line.match(TERM_ITEM_PATTERN)?.[1].length ?? 0;
    const isAfterItem = level > 0 && prevLevel > 0;
    let marker = "";

    if (!text) itemCount = 0;

    if (level === 1) {
      itemCount += 1;
      subItemCount = 0;
      marker = `${itemCount}.`;
    } else if (level === 2) {
      subItemCount += 1;
      marker = `${String.fromCharCode(96 + subItemCount)}.`;
    }

    prevLevel = level;

    return { text, level, marker, isAfterItem };
  });
};
