import { getTranslations } from "next-intl/server";
import { LanguageSettingsForm } from "./_components";

export default async function Page() {
  const t = await getTranslations("MyPageLanguage");

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-h1-bold text-layout-header-default">{t("title")}</h1>
      <LanguageSettingsForm />
    </div>
  );
}
