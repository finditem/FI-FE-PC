"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { useTranslations } from "next-intl";
import { useEmailLoginConfig } from "../../_hooks/useEmailLoginConfig/useEmailLoginConfig";
import { LoginFormType } from "../../_types/LoginFormType";
import { Button, CheckBox, InputText } from "@/components";
import { LogoLink } from "../../../_components";
import { Link } from "@/i18n/navigation";

const EmailLoginForm = () => {
  const t = useTranslations("EmailLoginForm");
  const emailLoginConfig = useEmailLoginConfig();
  const { register, control, handleSubmit } = useFormContext<LoginFormType>();
  const checkBoxValues = useWatch({ control, name: "rememberId" });

  // TODO(수현): 데이터 레이어를 가져올 때 FI-FE의 useLoginForm으로 로그인 API 호출, 아이디 기억하기 쿠키, 오류 안내를 연결한다.
  const onSubmitLogin = handleSubmit(() => {});

  return (
    <form onSubmit={onSubmitLogin}>
      <main className="flex w-full justify-center px-4 pb-20 pt-[177px]">
        <div className="flex w-full max-w-[450px] flex-col gap-6">
          <div className="flex w-full flex-col items-center gap-10">
            <LogoLink showSlogan={false} />

            {/* 로그인 입력칸 */}
            <fieldset className="flex w-full flex-col gap-4">
              <legend className="sr-only">{t("legend")}</legend>
              {emailLoginConfig.map((item) => (
                <InputText key={item.inputOption.name} {...item} />
              ))}

              {/* 체크박스 */}
              <div className="flex h-10 items-center">
                <CheckBox
                  {...register("rememberId", { required: false })}
                  id="rememberId"
                  label={t("rememberId")}
                  boxSize="size-[18px]"
                  textStyle="text-body2-semibold text-neutral-normal-default ml-2"
                  iconSize="h-[6px]"
                  checked={!!checkBoxValues}
                />
              </div>
            </fieldset>
          </div>

          {/* 로그인 버튼 */}
          <footer className="flex w-full flex-col gap-5">
            <Button
              type="submit"
              ignoreBase
              // Figma의 shadow2 효과는 대응하는 그림자 토큰이 없어 값을 그대로 쓴다.
              className="h-12 w-full gap-2 rounded-[10px] border border-white px-5 text-body1-semibold text-brand-subtle-default shadow-[0_4px_8px_rgba(0,0,0,0.08),0_0_2px_rgba(0,0,0,0.05)] bg-fill-brand-strong-default flex-center disabled:text-brand-subtle-disabled disabled:bg-fill-brand-strong-disabled"
            >
              {t("submit")}
            </Button>

            {/* divider 구분선 */}
            <div className="flex h-4 w-full items-center gap-4">
              <span className="flex-1 border-t border-divider-default" aria-hidden={true} />
              <span className="text-caption1-medium text-layout-body-default">
                {t("troubleLoggingIn")}
              </span>
              <span className="flex-1 border-t border-divider-default" aria-hidden={true} />
            </div>

            {/* 링크 이동 */}
            <nav className="flex h-11 w-full items-center gap-1.5">
              <div className="flex h-full flex-1 justify-end">
                <Link
                  href="/find-pw"
                  className="flex h-full items-center rounded-[10px] px-3 text-body2-semibold text-neutral-normal-default"
                >
                  {t("findPassword")}
                </Link>
              </div>

              <div className="h-4 w-px bg-flatGray-50" aria-hidden={true} />

              <div className="flex h-full flex-1 justify-start">
                <Link
                  href="/sign-up"
                  className="flex h-full items-center rounded-[10px] px-3 text-body2-semibold text-brand-normal-default"
                >
                  {t("signUp")}
                </Link>
              </div>
            </nav>
          </footer>
        </div>
      </main>
    </form>
  );
};

export default EmailLoginForm;
