"use no memo";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";
import { useSignUpInputConfig } from "../../_hooks/useSignUpInputConfig/useSignUpInputConfig";
import { useSignUpBtnClick } from "../../_hooks/useSignUpBtnClick";
import { SIGN_UP_SUBMIT_BUTTON_STYLE } from "../../_constants/SIGN_UP_BUTTON_STYLE";
import { Button } from "@/components";
import SignUpItem from "../SignUpItem/SignUpItem";

const SignUpField = ({ onNext }: { onNext: () => void }) => {
  const t = useTranslations("SignUpField");
  const signUpInputConfig = useSignUpInputConfig();
  const {
    control,
    trigger,
    formState: { isValid },
  } = useFormContext();

  const isEmailAuthVerifiedForm = useWatch({ control, name: "isEmailAuthVerified" });
  const isNicknameVerifiedForm = useWatch({ control, name: "isNicknameVerified" });

  const {
    isEmailDisabled,
    isEmailAuthDisabled,
    isEmailAuthVerified: isEmailAuthVerifiedLocal,
    handlerToClick,
    isNicknameVerified: isNicknameVerifiedLocal,
    isNicknameDisabled,
    EmailPending,
    EmailCodePending,
    timer,
  } = useSignUpBtnClick();

  const finalEmailVerified = isEmailAuthVerifiedForm || isEmailAuthVerifiedLocal;
  const finalNicknameVerified = isNicknameVerifiedForm || isNicknameVerifiedLocal;

  const handleVerified = (name: string) => {
    if (name === "emailAuth") return finalEmailVerified;
    if (name === "nickname") return finalNicknameVerified;
    return false;
  };

  const isNextEnabled = isValid && finalEmailVerified && finalNicknameVerified;

  const password = useWatch({ control, name: "password" });

  useEffect(() => {
    void trigger("passwordConfirm");
  }, [password, trigger]);

  const handleDisabled = (name: string) => {
    if (name === "emailAuth") return isEmailAuthDisabled;
    else if (name === "email") return isEmailDisabled;
    else if (name === "nickname") return isNicknameDisabled;
  };

  const handleBtnDisabled = (name: string) => {
    if (name === "emailAuth") return EmailCodePending || isEmailAuthDisabled;
    else if (name === "email") return EmailPending || timer > 0;
  };

  const handleTimer = (name: string) => {
    if (name === "emailAuth" && timer > 0) return timer;
  };

  return (
    <div className="flex w-full justify-center px-4 pb-[62px] pt-[110px]">
      <div className="flex w-full max-w-[450px] flex-col gap-10">
        <div className="flex w-full flex-col gap-6">
          <h1 className="text-title3-bold text-black">{t("title")}</h1>

          <div className="flex w-full flex-col gap-5">
            {signUpInputConfig.map((item) => (
              <SignUpItem
                key={item.inputOption.name}
                {...item}
                isVerified={handleVerified(item.inputOption.name)}
                inputOption={{
                  disabled: handleDisabled(item.inputOption.name),
                  autoFocus: item.inputOption.name === "email",
                  ...item.inputOption,
                }}
                btnOption={{
                  ...item.btnOption,
                  btnOnClick: () => handlerToClick(item.inputOption.name),
                  disabled: handleBtnDisabled(item.inputOption.name),
                }}
                caption={{
                  ...item.caption,
                  timer: handleTimer(item.inputOption.name),
                }}
              />
            ))}
          </div>
        </div>

        <Button
          ignoreBase
          className={SIGN_UP_SUBMIT_BUTTON_STYLE}
          aria-label={t("nextAriaLabel")}
          onClick={onNext}
          disabled={!isNextEnabled}
        >
          {t("next")}
        </Button>
      </div>
    </div>
  );
};

export default SignUpField;
