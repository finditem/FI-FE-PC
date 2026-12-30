import Image from "next/image";
import { routing } from "@/i18n/routing";
import { cn } from "@/utils";

interface LanguageOptionProps {
  /** 이 줄이 나타내는 언어. 국기 그림과 라디오 값에 씁니다. */
  locale: (typeof routing.locales)[number];
  /** 언어 이름. 화면 언어와 상관없이 그 언어로 적은 이름을 넘깁니다. */
  label: string;
  /** 고른 언어인지 여부. 고르면 줄 바탕이 회색으로 바뀝니다. */
  isSelected: boolean;
  /** 이 언어를 골랐을 때 실행할 함수 */
  onSelect: () => void;
}

/**
 * 언어 설정 카드의 언어 한 줄입니다. 줄 전체를 눌러 고를 수 있습니다.
 *
 * @remarks
 * - 라디오는 24px로, 공통 `Radio`(16px)와 크기와 비율이 달라 여기서 그립니다.
 * - 시안에서 두 번째 줄만 모서리가 4px인데, 첫 줄과 같은 10px로 맞춥니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <LanguageOption locale="ko" label={tLanguage("ko")} isSelected onSelect={() => setSelected("ko")} />
 * ```
 */
const LanguageOption = ({ locale, label, isSelected, onSelect }: LanguageOptionProps) => (
  <label
    className={cn(
      "relative flex h-20 cursor-pointer items-center gap-4 rounded-[10px] px-5",
      isSelected && "bg-fill-neutral-strong-default"
    )}
  >
    <input
      type="radio"
      name="mypage-language"
      value={locale}
      checked={isSelected}
      onChange={onSelect}
      className="peer sr-only"
    />
    <span
      aria-hidden={true}
      className={cn(
        "relative size-6 shrink-0 rounded-full border-[1.5px] border-neutral-normal-default bg-white",
        "before:absolute before:inset-[4.5px] before:scale-0 before:rounded-full before:bg-flatGreen-500",
        "peer-checked:border-brand-normal-enteredSelected peer-checked:before:scale-100",
        "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2"
      )}
    />
    <span className="flex items-center gap-3 text-body1-medium text-layout-header-default">
      <Image src={`/header/flag-${locale}.webp`} alt="" width={36} height={36} />
      <span lang={locale}>{label}</span>
    </span>
  </label>
);

export default LanguageOption;
