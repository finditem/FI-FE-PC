"use no memo";
"use client";

import { ChangeEvent, useEffect } from "react";
import { useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";
import { TERMS_CONFIG } from "../../_constants/TERMS_CONFIG";
import { SIGN_UP_SUBMIT_BUTTON_STYLE } from "../../_constants/SIGN_UP_BUTTON_STYLE";
import { useTermsConfig } from "../../_hooks/useTermsConfig/useTermsConfig";
import { Button, CheckBox, Icon } from "@/components";

interface TermsAgreementProps {
  /** 이전으로 버튼을 눌렀을 때 실행할 함수 */
  onPrev: () => void;
  /** 약관 상세(모달)를 열 함수. 약관 이름(`TERMS_CONFIG`의 `name`)을 받습니다. */
  onOpenDetail: (termKey: string) => void;
  /** 가입 완료 버튼을 눌렀을 때 실행할 함수 */
  onComplete: () => void;
  /** 가입 요청 중이면 버튼을 막습니다. */
  isPending?: boolean;
}

/**
 * 회원가입 2단계 약관 동의 화면입니다. 전체 동의와 약관별 동의, 약관 상세 열기를 제공합니다.
 *
 * @remarks
 * - FI-FE의 `TermsAgreement`를 PC 디자인에 맞춘 것으로, 동의 상태는 상위 `FormProvider`의 폼 값에 저장됩니다.
 * - 만 14세 이상 항목은 상세 약관이 없어 화살표 버튼을 그리지 않습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <TermsAgreement onPrev={onPrev} onOpenDetail={openTermDetail} onComplete={completeTerms} />
 * ```
 */
const TermsAgreement = ({ onPrev, onOpenDetail, onComplete, isPending }: TermsAgreementProps) => {
  const t = useTranslations("TermsAgreement");
  const termsConfig = useTermsConfig();
  const {
    register,
    setValue,
    control,
    formState: { isValid },
  } = useFormContext();

  const selectAll = useWatch({ control, name: "selectAll" });
  const termsValue = useWatch({ control, name: TERMS_CONFIG.map((item) => item.name) });

  // 전체 체크박스 상태 동기화 로직
  const allChecked =
    Array.isArray(termsValue) && termsValue.length === TERMS_CONFIG.length
      ? termsValue.every(Boolean)
      : false;

  useEffect(() => {
    if (selectAll !== allChecked) {
      setValue("selectAll", allChecked, { shouldValidate: false, shouldDirty: false });
    }
  }, [selectAll, allChecked, setValue]);

  // 전체 선택/해제 핸들러
  const handleToggleAll = (e: ChangeEvent<HTMLInputElement>) => {
    const checked = e.currentTarget.checked;
    TERMS_CONFIG.forEach((item) => {
      setValue(item.name, checked, { shouldValidate: true, shouldDirty: true });
    });
    setValue("selectAll", checked, { shouldValidate: false, shouldDirty: false });
  };

  return (
    <div className="flex w-full justify-center px-4 pb-20 pt-[74px]">
      <div className="flex w-full max-w-[450px] flex-col gap-3">
        <button
          type="button"
          onClick={onPrev}
          className="flex h-6 w-fit items-center gap-1.5 text-body1-medium text-neutral-normal-default"
        >
          <Icon name="ArrowLeft" size={18} />
          {t("prev")}
        </button>

        <div className="flex w-full flex-col gap-10">
          <div className="flex w-full flex-col gap-6">
            <h1 className="text-title3-bold text-black">{t("defaultTitle")}</h1>

            <div className="flex w-full flex-col gap-5">
              <p className="text-h3-semibold text-layout-header-default">
                {t("descriptionLine1")} {t("descriptionLine2")}
              </p>

              <div className="flex w-full flex-col gap-8">
                {/* 전체 동의 */}
                {/* Figma는 아래 구분선을 안쪽에 그려 높이가 68px이므로 아래 여백에서 구분선 두께(1px)를 뺀다. */}
                <div className="flex w-full border-b border-divider-default pb-[11px] pt-3">
                  <div className="flex h-11 items-center">
                    <CheckBox
                      id="selectAll"
                      label={t("selectAll")}
                      {...register("selectAll")}
                      onChange={handleToggleAll}
                      checked={!!selectAll}
                    />
                  </div>
                </div>

                {/* 약관별 동의 */}
                <ul className="flex w-full flex-col gap-5">
                  {termsConfig.map((item, index) => (
                    <li key={item.name} className="flex h-11 w-full items-center justify-between">
                      <CheckBox
                        id={item.name}
                        label={item.label}
                        {...register(item.name, item.validation)}
                        checked={!!termsValue?.[index]}
                      />
                      {item.name !== "over14Age" && (
                        <button
                          type="button"
                          className="flex h-full w-11 items-center justify-end"
                          aria-label={t("openDetail", { term: item.label })}
                          onClick={() => onOpenDetail(item.name)}
                        >
                          <Icon
                            name="ChevronRight"
                            size={24}
                            className={
                              termsValue?.[index]
                                ? "text-neutral-normal-enteredSelected"
                                : "text-neutral-normal-default"
                            }
                          />
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <Button
            ignoreBase
            className={SIGN_UP_SUBMIT_BUTTON_STYLE}
            onClick={onComplete}
            disabled={!isValid || isPending}
          >
            {t("submit")}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TermsAgreement;
