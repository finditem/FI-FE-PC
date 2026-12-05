"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { reloadWithLocale, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { usePopoverOutsideClose } from "@/hooks";
import { Icon } from "@/components/common";
import { cn } from "@/utils";

/**
 * 헤더의 언어 선택 버튼과 메뉴입니다. 언어를 고르면 같은 화면을 그 언어로 다시 불러옵니다.
 *
 * @remarks
 * - 언어 전환 방식은 로그인 화면의 `LanguageDropdown`과 같습니다(`reloadWithLocale`).
 * - 메뉴는 버튼 오른쪽 끝에 맞춰 헤더 바로 아래(버튼 아래 20px)에 펼쳐집니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <LanguageMenu />
 * ```
 */
const LanguageMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const t = useTranslations("HeaderLanguageMenu");
  const tLanguage = useTranslations("LanguageSwitcher");
  const pathname = usePathname();
  const searchParams = useSearchParams();

  usePopoverOutsideClose(isOpen, anchorRef, menuRef, () => setIsOpen(false));

  const handleSelect = (nextLocale: (typeof routing.locales)[number]) => {
    setIsOpen(false);
    if (nextLocale === locale) return;
    reloadWithLocale(pathname, nextLocale, searchParams.toString());
  };

  return (
    <div ref={anchorRef} className="relative">
      <button
        type="button"
        aria-label={t("ariaLabel", { language: tLanguage(locale) })}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="h-10 w-[99px] gap-1 text-body1-medium text-labelsVibrant-primary flex-center"
      >
        <Icon name="HeaderTranslate" size={20} className="text-layout-header-default" />
        {tLanguage(locale)}
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          role="listbox"
          aria-label={t("listAriaLabel")}
          className="absolute right-0 top-[calc(100%+20px)] z-50 flex w-[148px] flex-col overflow-hidden rounded-[20px] border border-white bg-[rgba(245,245,245,0.88)] shadow-[0_4px_12px_rgba(0,0,0,0.12)] backdrop-blur-[4px]"
        >
          {routing.locales.map((option, index) => (
            <button
              key={option}
              type="button"
              role="option"
              aria-selected={option === locale}
              onClick={() => handleSelect(option)}
              className={cn(
                "flex w-full items-center gap-2 px-7 py-4 text-h3-medium text-flatGray-900",
                index > 0 && "border-t border-white"
              )}
            >
              <Image src={`/header/flag-${option}.webp`} alt="" width={24} height={24} />
              {tLanguage(option)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageMenu;
