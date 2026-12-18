import { useTranslations } from "next-intl";
import { KEYBOARD_GUIDE_KEYS } from "../../PlaceSearchDropdownTypes";

/**
 * 드롭다운 맨 아래의 키보드 단축키 안내와 검색 범위 안내입니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <KeyboardGuide />
 * ```
 */
const KeyboardGuide = () => {
  const t = useTranslations("PlaceSearchDropdown");

  return (
    // TODO(수현): 확인 필요 - Figma 구분선과 키 테두리(#eef0ef), 단축키 설명 글자색(#9ba3a6), 키 이름 글꼴(9px/600)은 대응하는 토큰이 없어 값을 그대로 쓴다.
    <div className="flex h-[39px] items-center justify-between border-t border-[#eef0ef] px-4">
      <ul className="flex items-center gap-2">
        {KEYBOARD_GUIDE_KEYS.map((key) => (
          <li key={key} className="flex items-center gap-1">
            <kbd className="flex h-[15px] items-center rounded-[3px] border border-[#eef0ef] px-1 font-sans text-[9px] font-semibold leading-[11px] text-neutral-strong-placeholder">
              {t(`keyboard.${key}.key`)}
            </kbd>
            <span className="text-caption2-regular text-[#9ba3a6]">
              {t(`keyboard.${key}.action`)}
            </span>
          </li>
        ))}
      </ul>
      <span className="text-caption2-semibold text-brand-normal-default">{t("searchScope")}</span>
    </div>
  );
};

export default KeyboardGuide;
