import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { AlertIllustration, ChatIllustration, CtaSection, FeatureSection } from "./_components";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("HelloPage");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    other: { "page-type": "hello" },
  };
}

export default async function Page() {
  const t = await getTranslations("HelloPage");

  return (
    <div className="mx-auto w-[1120px] py-10">
      <h1 className="sr-only">{t("metaTitle")}</h1>

      <FeatureSection name="intro">
        <div className="flex h-[220px] w-full items-end justify-center rounded-[10px] bg-fill-brand-normal-default">
          <Image src="/hello/hero-character.svg" alt="" width={170} height={191} priority />
        </div>
      </FeatureSection>

      <FeatureSection name="browse" isHighlighted>
        {/* TODO(지권): 게시글 목록 휴대폰 화면(Figma 21290:75120)의 원본 이미지를 받으면 이 자리에 넣는다. */}
        <div className="h-[405px] w-[196px]" />
      </FeatureSection>

      <FeatureSection name="chat">
        <ChatIllustration />
      </FeatureSection>

      <FeatureSection name="alert" isHighlighted>
        <AlertIllustration />
      </FeatureSection>

      <CtaSection />
    </div>
  );
}
