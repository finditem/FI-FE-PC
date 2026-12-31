import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { TERM_CONTENTS } from "@/constants/TERM_CONTENTS";
import { TermConsent } from "./_components";
import { TERM_PAGE_LIST } from "./_constants/TERM_PAGE_LIST";

interface PageProps {
  params: Promise<{ locale: string; termName: string }>;
}

const findTermPage = (termName: string) => TERM_PAGE_LIST.find(({ route }) => route === termName);

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, termName } = await params;
  const termPage = findTermPage(termName);

  if (!termPage) return {};

  const t = await getTranslations("TermsPage");
  const title = t(`title.${termPage.route}`);

  return {
    title,
    description: t("description", { title }),
    // 약관 본문이 한국어만 있어 영어 주소는 번역 전까지 색인에서 뺀다.
    ...(locale !== "ko" && { robots: { index: false } }),
    other: { "page-type": "terms" },
  };
}

export default async function Page({ params }: PageProps) {
  const termPage = findTermPage((await params).termName);

  if (!termPage) notFound();

  const { route, termKey, isOptional } = termPage;
  const t = await getTranslations("TermsPage");

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-h1-bold text-layout-header-default">{t(`title.${route}`)}</h1>
      <div>
        {/* key가 없으면 선택 약관끼리 옮겨 갈 때 앞 약관의 체크 상태가 남는다. */}
        {isOptional && <TermConsent key={termKey} id={termKey} label={t(`consent.${route}`)} />}
        <div
          lang="ko"
          className="w-[720px] whitespace-pre-wrap break-words text-body2-regular text-layout-body-default"
        >
          {TERM_CONTENTS[termKey].content}
        </div>
      </div>
    </div>
  );
}
