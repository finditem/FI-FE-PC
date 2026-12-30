import { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";

interface FeatureSectionProps {
  /** 소개할 기능. `HelloFeatureSection` 네임스페이스에서 제목과 설명을 고릅니다. */
  name: "intro" | "browse" | "chat" | "alert";
  /** `true`면 배경을 연한 초록으로 칠합니다. (default: false) */
  isHighlighted?: boolean;
  /** 제목 위에 놓을 그림 */
  children: ReactNode;
}

/**
 * 서비스 소개의 기능 하나를 그림, 제목, 설명 순서로 보여 주는 구역입니다.
 *
 * @remarks
 * - 첫 구역(`intro`)만 시안의 위 여백이 30px이고 나머지는 60px입니다.
 * - 설명은 시안처럼 `intro`만 531px에서 줄을 바꿉니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <FeatureSection name="alert" isHighlighted>
 *   <AlertIllustration />
 * </FeatureSection>
 * ```
 */
const FeatureSection = ({ name, isHighlighted = false, children }: FeatureSectionProps) => {
  const t = useTranslations("HelloFeatureSection");
  const isIntro = name === "intro";

  return (
    <section
      aria-labelledby={`hello-${name}`}
      className={cn(
        "flex flex-col items-center gap-10 px-9 pb-[60px]",
        isIntro ? "pt-[30px]" : "pt-[60px]",
        isHighlighted && "bg-layoutBrand"
      )}
    >
      {children}
      <div className="flex flex-col items-center gap-5 text-center">
        <h2 id={`hello-${name}`} className="text-h1-bold text-layout-header-default">
          {t(`${name}Title`)}
        </h2>
        <p
          className={cn(
            "break-keep text-body1-regular text-layout-body-default",
            isIntro && "max-w-[531px]"
          )}
        >
          {t(`${name}Description`)}
        </p>
      </div>
    </section>
  );
};

export default FeatureSection;
