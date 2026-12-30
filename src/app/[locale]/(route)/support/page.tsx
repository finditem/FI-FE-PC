import { getTranslations } from "next-intl/server";
import FaqAccordion from "./_components/FaqAccordion/FaqAccordion";
import InquiryButton from "./_components/InquiryButton/InquiryButton";

export default async function Page() {
  const t = await getTranslations("SupportLayout");

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-h1-bold text-layout-header-default">{t("title")}</h1>
      <FaqAccordion />
      {/* 시안의 목록과 버튼 사이 48px에서 위 요소들과 같은 간격 32px을 뺀 만큼 더 띄운다. */}
      <div className="mt-4 flex justify-end">
        <InquiryButton />
      </div>
    </div>
  );
}
