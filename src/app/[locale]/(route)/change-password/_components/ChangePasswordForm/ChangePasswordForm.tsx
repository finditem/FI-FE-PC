"use client";
"use no memo";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { Button, InputText } from "@/components";
import { PASSWORD_PATTERN } from "@/constants/PASSWORD_PATTERN";
import { useToast } from "@/context/ToastContext";
import { MOCK_MYPAGE_ACCOUNT } from "@/mock/data";
import { cn } from "@/utils";
import { ChangePasswordFormType } from "../../_types/ChangePasswordFormType";
import FindPasswordToast from "./_internal/FindPasswordToast/FindPasswordToast";

// TODO(지권): 비밀번호 확인 API(FI-FE `usePostVerifyPassword`)를 옮길 때 실제 요청으로 바꾼다.
const requestVerifyPassword = async (currentPassword: string) => {
  if (currentPassword === MOCK_MYPAGE_ACCOUNT.wrongPassword) {
    throw new Error("mock verify failure");
  }
};

// TODO(지권): 비밀번호 변경 API(FI-FE `usePostChangePassword`, `PATCH /users/me/password`)를 옮길 때 실제 요청으로 바꾼다.
const requestChangePassword = async (newPassword: string) => {
  if (newPassword === MOCK_MYPAGE_ACCOUNT.failingPassword) {
    throw new Error("mock change failure");
  }
};

/**
 * 현재 비밀번호를 확인한 뒤 새 비밀번호로 바꾸는 폼입니다. Figma `FNC-015_로그인_마이페이지_비밀번호변경_PC`(21290:66484)를 따릅니다.
 *
 * @remarks
 * - 현재 비밀번호를 확인하고, 새 비밀번호가 규칙에 맞고, 두 번 입력한 값이 같아야 변경 완료를 누를 수 있습니다.
 * - 확인한 뒤 현재 비밀번호를 고치면 확인이 풀려 다시 확인해야 합니다. 시안대로 확인한 뒤에도 입력칸을 잠그지 않습니다.
 * - 바꾸는 데 성공하면 시안대로 입력칸을 비우고 이 화면에 남습니다. FI-FE는 마이페이지로 이동합니다.
 * - API가 없어 `MOCK_MYPAGE_ACCOUNT`의 두 값으로 불일치와 변경 실패를 흉내 냅니다. 그 밖의 값은 모두 성공합니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <ChangePasswordForm />
 * ```
 */
const ChangePasswordForm = () => {
  const t = useTranslations("MyPageChangePassword");
  const { addToast } = useToast();
  const [verifiedPassword, setVerifiedPassword] = useState("");
  const methods = useForm<ChangePasswordFormType>({
    mode: "onChange",
    defaultValues: { currentPassword: "", newPassword: "", newPasswordConfirm: "" },
  });
  const {
    control,
    formState: { errors },
    getValues,
    handleSubmit,
    reset,
    setError,
    setFocus,
    trigger,
  } = methods;
  const [currentPassword, newPassword, newPasswordConfirm] = useWatch({
    control,
    name: ["currentPassword", "newPassword", "newPasswordConfirm"],
  });

  const isVerified = !!currentPassword && currentPassword === verifiedPassword;
  const isNewPasswordValid = !!newPassword && !errors.newPassword;
  const canSubmit = isVerified && isNewPasswordValid && newPassword === newPasswordConfirm;

  const verifyPassword = async () => {
    if (!currentPassword) {
      setFocus("currentPassword");
      return;
    }

    try {
      await requestVerifyPassword(currentPassword);
      setVerifiedPassword(currentPassword);
      // 새 비밀번호를 먼저 적어 두었다면 방금 확인한 비밀번호와 같은지 다시 검사한다.
      if (newPassword) void trigger("newPassword");
    } catch {
      setError("currentPassword", { type: "mismatch", message: t("passwordMismatch") });
    }
  };

  const changePassword = handleSubmit(async (values) => {
    try {
      await requestChangePassword(values.newPassword);
      setVerifiedPassword("");
      reset();
      addToast(t("changeSuccess"), "success");
    } catch {
      addToast(t("changeError"), "error");
    }
  });

  return (
    <FormProvider {...methods}>
      <form onSubmit={changePassword} className="flex w-full max-w-[550px] flex-col gap-8">
        {/* 안내 문구가 없을 때도 시안처럼 자리를 비워 두어, 문구가 나타나도 아래 입력칸이 움직이지 않게 한다. */}
        <div className="min-h-[92px]">
          <InputText
            label={t("currentPasswordLabel")}
            size="medium"
            inputOption={{
              name: "currentPassword",
              type: "password",
              autoComplete: "current-password",
              autoFocus: true,
              placeholder: t("currentPasswordPlaceholder"),
              maxLength: 16,
              validation: { required: true },
            }}
            btnOption={{ btnLabel: t("verifyPassword"), btnOnClick: verifyPassword }}
            caption={{ isSuccess: isVerified, successMessage: t("passwordMatch") }}
          />
        </div>

        <InputText
          label={t("newPasswordLabel")}
          inputOption={{
            name: "newPassword",
            type: "password",
            autoComplete: "new-password",
            placeholder: t("newPasswordPlaceholder"),
            maxLength: 16,
            validation: {
              required: t("passwordRule"),
              pattern: { value: PASSWORD_PATTERN, message: t("passwordRule") },
              validate: (value: string) =>
                value !== getValues("currentPassword") || t("sameAsCurrentPassword"),
              deps: ["newPasswordConfirm"],
            },
          }}
          caption={{
            isSuccess: isNewPasswordValid,
            successMessage: t("passwordRule"),
            rule: t("passwordRule"),
          }}
        />

        {/* 시안에서 이 칸은 비어 있을 때 96px, 값이 있을 때 100px이다. */}
        <div className={cn(newPasswordConfirm ? "min-h-[100px]" : "min-h-[96px]")}>
          <InputText
            label={t("newPasswordConfirmLabel")}
            inputOption={{
              name: "newPasswordConfirm",
              type: "password",
              autoComplete: "new-password",
              placeholder: t("newPasswordConfirmPlaceholder"),
              maxLength: 16,
              validation: {
                required: true,
                validate: (value: string) =>
                  value === getValues("newPassword") || t("passwordMismatch"),
              },
            }}
          />
        </div>

        <Button type="submit" size="big" disabled={!canSubmit}>
          {t("submit")}
        </Button>
      </form>

      {errors.currentPassword?.type === "mismatch" && <FindPasswordToast />}
    </FormProvider>
  );
};

export default ChangePasswordForm;
