"use client";
"use no memo";

import { useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";
import { EMAIL_DOMAINS } from "@/components/common/Input/InputEmail/constantInputEmail";
import { useHorizontalDragScroll } from "@/hooks";
import { INQUIRY_EMAIL_PATTERN } from "../../../../_constants/INQUIRY_CONST";
import type { InquiryFormValues } from "../../../../_types/InquiryFormValues";
import InquiryTextField from "../InquiryTextField/InquiryTextField";

/**
 * 1:1 문의 모달의 답변 받을 이메일 입력칸입니다. 아래에 도메인을 붙인 추천 이메일을 보여 줍니다.
 *
 * @remarks
 * - 추천은 `@` 앞에 입력한 아이디로 만듭니다. 시안처럼 이메일을 다 채운 뒤에도 남아 있어, 눌러서 도메인을 바꿀 수 있습니다.
 * - 추천이 칸 너비를 넘으면 끌어서 옆으로 넘깁니다. 추천을 눌러도 입력칸의 초점은 그대로입니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <InquiryEmailField />
 * ```
 */
const InquiryEmailField = () => {
  const t = useTranslations("InquiryModal");
  const tInput = useTranslations("InputEmail");
  const { control, setValue } = useFormContext<InquiryFormValues>();
  const { ref: scrollRef, onMouseDown } = useHorizontalDragScroll();
  const localPart = useWatch({ control, name: "email" }).trim().split("@")[0];

  return (
    <InquiryTextField
      name="email"
      type="email"
      autoComplete="email"
      label={t("emailLabel")}
      placeholder={t("emailPlaceholder")}
      validation={{
        required: t("emailPlaceholder"),
        pattern: { value: INQUIRY_EMAIL_PATTERN, message: t("emailInvalid") },
      }}
    >
      {localPart && (
        <div ref={scrollRef} onMouseDown={onMouseDown} className="flex gap-1 no-scrollbar">
          {EMAIL_DOMAINS.map((domain) => {
            const email = `${localPart}@${domain}`;

            return (
              <button
                key={domain}
                type="button"
                aria-label={tInput("suggestionAriaLabel", { email })}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() =>
                  setValue("email", email, { shouldDirty: true, shouldValidate: true })
                }
                className="h-[21px] shrink-0 rounded-full px-1.5 text-caption2-regular text-layout-header-default bg-fill-neutral-strong-default"
              >
                {email}
              </button>
            );
          })}
        </div>
      )}
    </InquiryTextField>
  );
};

export default InquiryEmailField;
