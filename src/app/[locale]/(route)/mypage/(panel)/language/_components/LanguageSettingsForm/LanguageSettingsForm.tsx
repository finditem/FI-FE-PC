"use client";

import { FormEvent, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components";
import { reloadWithLocale, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import LanguageOption from "./_internal/LanguageOption/LanguageOption";

type AppLocale = (typeof routing.locales)[number];

/**
 * 서비스 언어를 고르고 바꾸는 카드입니다. Figma `FNC-051_마이페이지_언어설정`(21216:148974)을 따릅니다.
 *
 * @remarks
 * - 언어를 고르기만 해서는 바뀌지 않고, 변경하기를 눌러야 바뀝니다.
 * - 바꾸는 방식은 헤더의 언어 메뉴와 같습니다(`reloadWithLocale`). 같은 화면을 고른 언어로 다시 불러옵니다.
 * - 시안은 지금 언어가 골라져 있을 때도 버튼이 활성 상태입니다. 이때 누르면 아무 일도 일어나지 않습니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <LanguageSettingsForm />
 * ```
 */
const LanguageSettingsForm = () => {
  const t = useTranslations("MyPageLanguage");
  const tLanguage = useTranslations("LanguageSwitcher");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const [selected, setSelected] = useState<AppLocale>(locale);

  // TODO(지권): 선호 언어 API(`/users/me/preferred-language`)를 옮길 때 저장에 성공하면 언어를 바꾸도록 고친다.
  const changeLanguage = (e: FormEvent) => {
    e.preventDefault();
    if (selected === locale) return;
    reloadWithLocale(pathname, selected);
  };

  return (
    <form
      onSubmit={changeLanguage}
      className="flex flex-col gap-5 rounded-2xl border-[0.5px] border-labelsVibrant-quaternary bg-white p-[35.5px] shadow-[0_0_12px_rgba(0,0,0,0.04)]"
    >
      <fieldset>
        <legend className="sr-only">{t("legend")}</legend>
        {routing.locales.map((option) => (
          <LanguageOption
            key={option}
            locale={option}
            label={tLanguage(option)}
            isSelected={option === selected}
            onSelect={() => setSelected(option)}
          />
        ))}
      </fieldset>
      <Button type="submit" size="big">
        {t("changeButton")}
      </Button>
    </form>
  );
};

export default LanguageSettingsForm;
