import { cn } from "@/utils";
import { parseTermLines } from "../../_utils/parseTermLines/parseTermLines";

// 번호 항목은 한 단계마다 21px씩 들어간다. 배열 순서가 항목의 깊이다.
const LEVEL_STYLE = ["", "pl-[21px]", "pl-[42px]"];

/**
 * 약관 전문을 줄 단위로 그립니다. 번호 항목은 번호를 왼쪽에 내어 써서, 글이 두 줄이 되어도 첫 글자끼리 맞습니다.
 *
 * @remarks
 * - 약관은 한국어 원문만 있어 영어 화면에서도 `lang="ko"`로 표시합니다.
 *
 * @param content - `TERM_CONTENTS`의 약관 전문
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <TermContent content={TERM_CONTENTS.termsOfServiceAgreed.content} />
 * ```
 */
const TermContent = ({ content }: { content: string }) => (
  <div
    lang="ko"
    className="w-full max-w-[720px] break-words text-body2-regular text-layout-body-default"
  >
    {parseTermLines(content).map(({ text, level, marker, isAfterItem }, index) => (
      <p
        key={index}
        className={cn(
          "min-h-[1.4em] whitespace-pre-wrap",
          LEVEL_STYLE[level],
          isAfterItem && "mt-2"
        )}
      >
        {marker && (
          <span className="-ml-[21px] inline-block w-[21px] pr-[5px] text-right">{marker}</span>
        )}
        {text}
      </p>
    ))}
  </div>
);

export default TermContent;
