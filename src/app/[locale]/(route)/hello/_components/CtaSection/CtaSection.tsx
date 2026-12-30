import Image from "next/image";
import { useTranslations } from "next-intl";
import { Button } from "@/components";
import { Link } from "@/i18n/navigation";

/**
 * 서비스 소개 맨 아래에서 로고와 마무리 문구, 홈으로 가는 버튼을 보여 주는 구역입니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <CtaSection />
 * ```
 */
const CtaSection = () => {
  const t = useTranslations("HelloCtaSection");

  return (
    <section aria-labelledby="hello-cta" className="flex flex-col gap-[50px] px-9 py-[60px]">
      <div className="flex flex-col items-center gap-5 text-center">
        <Image src="/hello/cta-logo.svg" alt="" width={50} height={50} />
        <h2 id="hello-cta" className="text-h1-bold text-layout-header-default">
          {t("title")}
        </h2>
        <p className="text-body1-regular text-layout-body-default">{t("description")}</p>
      </div>
      <Button as={Link} href="/" size="big">
        {t("button")}
      </Button>
    </section>
  );
};

export default CtaSection;
