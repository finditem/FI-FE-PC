import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export const useRoutingGard = () => {
  const t = useTranslations("RoutingGard");
  const router = useRouter();

  const searchParams = useSearchParams();
  const gardStep = searchParams.get("step") ?? "1";

  // 저장된 단계를 처음 상태로 바로 읽는다. 별도 효과에서 읽으면 같은 렌더의 접근 검사가 1단계로 판단해
  // 2단계에서 새로고침할 때마다 1단계로 되돌아간다. 서버 렌더에서는 window가 없어 1단계로 둔다.
  const [maxStep, setMaxStep] = useState<number>(() => {
    if (typeof window === "undefined") return 1;
    return Number(window.sessionStorage.getItem("signup-max-step") ?? 1);
  });

  useEffect(() => {
    const isStep = gardStep === "1" || gardStep === "2";
    if (!isStep) {
      router.replace(`/sign-up?step=1`);
    }
    if (Number(gardStep) > maxStep) {
      alert(t("invalidAccess"));
      router.replace(`/sign-up?step=${maxStep}`);
    }
  }, [gardStep, maxStep, router, t]);

  // 외부 함수로 maxStep 업데이트
  const updateMaxStep = (nextStep: number) => {
    setMaxStep((prev) => {
      const newStep = nextStep > prev ? nextStep : prev;
      window.sessionStorage.setItem("signup-max-step", String(newStep));
      return newStep;
    });
  };

  return {
    updateMaxStep,
  };
};
