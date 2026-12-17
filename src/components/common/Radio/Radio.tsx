import { InputHTMLAttributes } from "react";
import { cn } from "@/utils";

/**
 * 여러 항목 중 하나만 고르는 라디오 컨트롤입니다. Figma 데스크탑 버전 Radio를 따릅니다.
 *
 * @remarks
 * - 컨트롤 자체가 16px로 작으므로, 클릭 영역은 `label`이나 감싸는 요소로 넓혀 화면 상황에 맞게 조절합니다.
 * - 같은 그룹의 라디오에는 같은 `name`을 넘깁니다. 선택 상태는 `checked`와 `onChange`로 제어합니다.
 * - 선택되면 초록 테두리 안에 초록 점이 생기고, 선택 전에는 흰 바탕에 회색 테두리입니다.
 * - `label`을 넘기면 오른쪽에 글자를 붙이고, 넘기지 않으면 `aria-label`로 이름을 지정해야 합니다.
 *
 * @author suhyeon
 */

interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** 라디오 오른쪽에 표시할 라벨 */
  label?: string;
  /** 최상위 `label` 요소에 적용할 클래스. 클릭 영역을 넓힐 때 사용합니다. */
  labelClassName?: string;
}

/**
 * @example
 * ```tsx
 * <Radio
 *   name="sort"
 *   value="latest"
 *   label="최신순"
 *   checked={sort === "latest"}
 *   onChange={(e) => setSort(e.target.value)}
 * />
 * ```
 */

const Radio = ({ label, labelClassName, disabled, ...props }: RadioProps) => {
  return (
    <label
      className={cn(
        "inline-flex items-center gap-2",
        disabled ? "cursor-not-allowed" : "cursor-pointer",
        labelClassName
      )}
    >
      <input type="radio" className="peer sr-only" disabled={disabled} {...props} />
      {/* Figma는 선택 시 반투명 초록 원 위에 흰 원(14px)과 초록 점(8px)을 겹쳐 그리므로, 흰 바탕에 1px 초록 테두리와 가운데 점으로 옮겼다. */}
      <span
        aria-hidden="true"
        className={cn(
          "relative size-4 shrink-0 rounded-full border border-neutral-normal-default bg-fill-neutral-normal-default",
          "before:absolute before:inset-[3px] before:scale-0 before:rounded-full before:bg-flatGreen-500",
          "peer-checked:border-brand-normal-enteredSelected peer-checked:before:scale-100",
          "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2"
        )}
      />
      {label && <span className="select-none">{label}</span>}
    </label>
  );
};

export default Radio;
