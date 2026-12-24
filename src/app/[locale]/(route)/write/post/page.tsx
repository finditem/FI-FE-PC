import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { WriteForm } from "./_components";
import { WRITE_POST_TYPE } from "./_constants/WRITE_CONST";
import type { WritePostTypeParam } from "./_constants/WRITE_CONST";

interface PageProps {
  searchParams: Promise<{ type?: string }>;
}

const isWritePostType = (type?: string): type is WritePostTypeParam =>
  !!type && Object.hasOwn(WRITE_POST_TYPE, type);

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { type } = await searchParams;
  const t = await getTranslations("PostWritePage");

  return {
    title: isWritePostType(type) ? t(`${WRITE_POST_TYPE[type]}.title`) : t("defaultTitle"),
    description: isWritePostType(type)
      ? t(`${WRITE_POST_TYPE[type]}.description`)
      : t("defaultDescription"),
    other: { "page-type": "write-post" },
  };
}

export default async function Page({ searchParams }: PageProps) {
  const { type } = await searchParams;
  if (!isWritePostType(type)) notFound();

  const t = await getTranslations("PostWritePage");

  return (
    <div className="mx-auto flex w-[800px] flex-col gap-[30px] py-20">
      <h1 className="text-title3-bold text-neutral-normal-enteredSelected">
        {t(`${WRITE_POST_TYPE[type]}.title`)}
      </h1>
      <WriteForm />
    </div>
  );
}
