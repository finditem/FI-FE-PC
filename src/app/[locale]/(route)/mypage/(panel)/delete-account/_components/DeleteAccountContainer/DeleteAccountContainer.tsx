"use client";
// 컴파일러가 FormProvider를 메모하면 입력 오류가 바뀌어도 입력칸이 다시 그려지지 않아 끈다.
"use no memo";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { ConfirmModal, Icon } from "@/components";
import { Link, useRouter } from "@/i18n/navigation";
import { cn } from "@/utils";
import { DeleteAccountFormType } from "../../_types/DeleteAccountFormType";
import DeleteAccountPassword from "./_internal/DeleteAccountPassword/DeleteAccountPassword";
import DeleteAccountReason from "./_internal/DeleteAccountReason/DeleteAccountReason";

const BACK_STYLE = "flex h-6 items-center gap-1.5 text-body1-medium text-neutral-normal-default";

interface DeleteAccountContainerProps {
  /** 비밀번호가 없는 소셜 로그인 회원인지 여부. 비밀번호 입력을 건너뛰고 바로 확인 모달을 띄웁니다. */
  isSocialUser: boolean;
}

/**
 * 탈퇴 사유 선택, 비밀번호 입력, 탈퇴 확인 순서로 진행하는 회원 탈퇴 화면입니다. Figma `FNC-052_마이페이지_회원탈퇴_PC`(21290:68181)를 따릅니다.
 *
 * @remarks
 * - 단계는 주소가 아니라 상태로 바꿉니다. 비밀번호 단계에서 이전으로를 눌러도 고른 사유가 남아 있습니다.
 * - 사유 단계의 이전으로는 계정 설정(`/mypage/account`)으로 돌아가는 링크입니다.
 * - 확인 모달에서 취소하면 FI-FE처럼 사유 선택으로 돌아갑니다. ESC 키와 배경 클릭은 모달만 닫습니다.
 * - 완료 화면은 헤더와 사이드 패널이 없어 `/mypage/delete-account/complete`로 옮겨 보여 줍니다. 뒤로 가도 이 화면으로 돌아오지 않게 주소를 바꿔치기합니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <DeleteAccountContainer isSocialUser={user.socialUser} />
 * ```
 */
const DeleteAccountContainer = ({ isSocialUser }: DeleteAccountContainerProps) => {
  const t = useTranslations("MyPageDeleteAccount");
  const router = useRouter();
  const [step, setStep] = useState<"reason" | "password">("reason");
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const methods = useForm<DeleteAccountFormType>({
    mode: "onChange",
    defaultValues: { reasons: [], otherReason: "", password: "" },
  });

  const isPasswordStep = step === "password";

  const backLabel = (
    <>
      <Icon name="ArrowLeft" size={18} />
      {t("prev")}
    </>
  );

  const cancelDelete = () => {
    setIsConfirmOpen(false);
    setStep("reason");
  };

  // TODO(지권): 회원 탈퇴 API(FI-FE `useDeleteAccount`)를 옮길 때 사유(`reasons`, `otherReason`)를 보내고, 성공하면 완료 화면으로 이동한다.
  const deleteAccount = () => router.replace("/mypage/delete-account/complete");

  return (
    <FormProvider {...methods}>
      <div className={cn("flex flex-col", isPasswordStep ? "gap-6" : "gap-8")}>
        <div className="flex flex-col items-start gap-3">
          {isPasswordStep ? (
            <button type="button" onClick={() => setStep("reason")} className={BACK_STYLE}>
              {backLabel}
            </button>
          ) : (
            <Link href="/mypage/account" className={BACK_STYLE}>
              {backLabel}
            </Link>
          )}
          <h1 className="text-h1-bold text-neutral-strong-default2">{t("title")}</h1>
        </div>

        {isPasswordStep ? (
          <DeleteAccountPassword onVerified={() => setIsConfirmOpen(true)} />
        ) : (
          <DeleteAccountReason
            onNext={() => (isSocialUser ? setIsConfirmOpen(true) : setStep("password"))}
          />
        )}
      </div>

      <ConfirmModal
        variant="danger"
        title={t("confirmTitle")}
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onCancel={cancelDelete}
        onConfirm={deleteAccount}
        cancelLabel={t("confirmCancel")}
        confirmLabel={t("confirmSubmit")}
      />
    </FormProvider>
  );
};

export default DeleteAccountContainer;
