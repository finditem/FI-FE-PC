import { getTranslations } from "next-intl/server";
import FaqAccordion from "./_components/FaqAccordion/FaqAccordion";

export default async function Page() {
  const t = await getTranslations("SupportLayout");

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-h1-bold text-layout-header-default">{t("title")}</h1>
      <FaqAccordion />
    </div>
  );
}
