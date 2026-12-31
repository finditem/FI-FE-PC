"use client";

import { FormEvent, useEffect, useId } from "react";
import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";
import { Button, InputText } from "@/components";
import { useToast } from "@/context/ToastContext";
import { MOCK_MYPAGE_ACCOUNT } from "@/mock/data";
import { DeleteAccountFormType } from "../../../../_types/DeleteAccountFormType";

// TODO(지권): 비밀번호 확인 API(FI-FE `usePostVerifyPassword`)를 옮길 때 실제 요청으로 바꾼다.
const requestVerifyPassword = async (password: string) => {
  if (password === MOCK_MYPAGE_ACCOUNT.wrongPassword) {
    throw new Error("mock verify failure");
  }
};

/**
 * 탈퇴하기 전에 비밀번호로 본인을 확인하는 두 번째 단계입니다. Figma `회원탈퇴_비밀번호 입력_PC`(21885:206680)를 따릅니다.
 *
 * @remarks
 * - 비밀번호가 틀리면 시안대로 경고 토스트만 띄우고, 바로 고칠 수 있게 입력칸으로 포커스를 옮깁니다. 입력칸에 오류 테두리는 그리지 않습니다.
 * - 시안은 비어 있을 때도 버튼이 활성 상태입니다. 이때 누르면 입력칸으로 포커스만 옮깁니다.
 * - FI-FE처럼 이 단계에서 새로고침하거나 창을 닫으면 브라우저가 한 번 더 묻습니다.
 *
 * @param onVerified - 비밀번호가 맞았을 때 실행할 함수
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <DeleteAccountPassword onVerified={() => setIsConfirmOpen(true)} />
 * ```
 */
const DeleteAccountPassword = ({ onVerified }: { onVerified: () => void }) => {
  const t = useTranslations("MyPageDeleteAccount");
  const titleId = useId();
  const { addToast } = useToast();
  const { getValues, setFocus } = useFormContext<DeleteAccountFormType>();

  useEffect(() => {
    const confirmLeave = (e: BeforeUnloadEvent) => e.preventDefault();

    window.addEventListener("beforeunload", confirmLeave);
    return () => window.removeEventListener("beforeunload", confirmLeave);
  }, []);

  const verifyPassword = async (e: FormEvent) => {
    e.preventDefault();
    const password = getValues("password");
    if (!password) {
      setFocus("password");
      return;
    }

    try {
      await requestVerifyPassword(password);
      onVerified();
    } catch {
      addToast(t("passwordMismatch"), "warning");
      setFocus("password");
    }
  };

  return (
    <form onSubmit={verifyPassword} className="flex w-full max-w-[550px] flex-col gap-3">
      <div className="flex min-h-[127px] flex-col gap-1.5">
        <h2 id={titleId} className="text-h3-semibold text-[#171717]">
          {t("passwordTitle")}
        </h2>
        <InputText
          inputOption={{
            name: "password",
            type: "password",
            "aria-labelledby": titleId,
            autoComplete: "current-password",
            autoFocus: true,
            placeholder: t("passwordPlaceholder"),
            maxLength: 16,
          }}
        />
      </div>

      <Button type="submit" size="big">
        {t("submit")}
      </Button>
    </form>
  );
};

export default DeleteAccountPassword;
