"use client";

import { FormEvent, useId } from "react";
import { useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";
import { Button, CheckBox, InputField } from "@/components";
import { DELETE_REASON_LIST, MAX_REASON_COUNT } from "../../../../_constants/DELETE_REASON_LIST";
import { DeleteAccountFormType, DeleteReason } from "../../../../_types/DeleteAccountFormType";

/**
 * 탈퇴 사유를 고르는 첫 단계입니다. 기타를 고르면 사유를 적는 입력칸이 나타납니다.
 *
 * @remarks
 * - 상위의 `FormProvider`에서 `reasons`, `otherReason` 값을 읽고 씁니다.
 * - 세 개를 고른 상태에서 하나를 더 고르면 FI-FE처럼 가장 먼저 고른 사유가 풀립니다.
 * - 하나 이상 골라야 다음으로 갈 수 있고, 기타를 골랐으면 내용도 적어야 합니다.
 *
 * @param onNext - 다음 버튼을 눌렀을 때 실행할 함수
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <DeleteAccountReason onNext={() => setStep("password")} />
 * ```
 */
const DeleteAccountReason = ({ onNext }: { onNext: () => void }) => {
  const t = useTranslations("MyPageDeleteAccount");
  const titleId = useId();
  const limitId = useId();
  const { control, setValue } = useFormContext<DeleteAccountFormType>();
  const [reasons, otherReason] = useWatch({ control, name: ["reasons", "otherReason"] });

  const isOtherSelected = reasons.includes("OTHER");
  const canGoNext = reasons.length > 0 && (!isOtherSelected || !!otherReason.trim());

  const toggleReason = (value: DeleteReason) => {
    const nextReasons = reasons.includes(value)
      ? reasons.filter((reason) => reason !== value)
      : [...reasons, value].slice(-MAX_REASON_COUNT);
    setValue("reasons", nextReasons);
  };

  const goNext = (e: FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={goNext} className="flex w-full max-w-[550px] flex-col gap-7">
      <div className="flex flex-col gap-1.5">
        <h2 id={titleId} className="text-[20px] font-semibold leading-6 text-labelsVibrant-primary">
          {t("reasonTitle")}
        </h2>
        <p id={limitId} className="text-body2-regular text-layout-body-default">
          {t("selectionLimit")}
        </p>
      </div>

      <div
        role="group"
        aria-labelledby={titleId}
        aria-describedby={limitId}
        className="flex flex-col gap-[18px]"
      >
        {DELETE_REASON_LIST.map(({ value, labelKey }) => (
          // 시안의 누르는 영역(350x36)에 맞춰 공통 CheckBox의 label을 넓힌다.
          <div key={value} className="w-[350px] [&>label]:py-1.5">
            <CheckBox
              id={value}
              label={t(`reason.${labelKey}`)}
              // 시안은 고른 항목도 글자색이 그대로라 CheckBox의 선택 색을 덮는다.
              textStyle="!text-neutral-normal-default"
              checked={reasons.includes(value)}
              onChange={() => toggleReason(value)}
            />
          </div>
        ))}

        {isOtherSelected && (
          <InputField
            name="otherReason"
            aria-label={t("otherLabel")}
            placeholder={t("otherPlaceholder")}
            wrapperClassName="gap-0"
            validation={{ required: t("otherRequired"), maxLength: 300 }}
          />
        )}
      </div>

      <Button type="submit" size="big" disabled={!canGoNext}>
        {t("next")}
      </Button>
    </form>
  );
};

export default DeleteAccountReason;
