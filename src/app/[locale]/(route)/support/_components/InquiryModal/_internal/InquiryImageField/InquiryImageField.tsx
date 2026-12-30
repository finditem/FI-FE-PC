"use client";
"use no memo";

import { ChangeEvent, useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useController } from "react-hook-form";
import { Icon } from "@/components";
import { useToast } from "@/context/ToastContext";
import { useHorizontalDragScroll, useObjectURLs } from "@/hooks";
import {
  INQUIRY_IMAGE_ACCEPT_TYPES,
  INQUIRY_IMAGE_MAX_BYTES,
  INQUIRY_IMAGE_MAX_COUNT,
} from "../../../../_constants/INQUIRY_CONST";
import type { InquiryFormValues } from "../../../../_types/InquiryFormValues";

const TILE_STYLE = "size-[104px] shrink-0 rounded-[10px] bg-fill-neutral-strong-default";

/**
 * 1:1 문의 모달의 사진 첨부 칸입니다. Figma 사진 첨부 시안(22796:240125)을 따릅니다.
 *
 * @remarks
 * - 파일 검사는 글쓰기 화면과 같습니다. 하나라도 jpg, jpeg, png가 아니거나 10MB를 넘으면 모두 붙이지 않고 실패 토스트를 띄웁니다.
 *   붙이면 5장을 넘는 경우에는 경고 토스트를 띄우고 붙이지 않습니다.
 * - 첫 사진에 대표 표시를 붙이고, 사진이 칸 너비를 넘으면 끌어서 옆으로 넘깁니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <InquiryImageField />
 * ```
 */
const InquiryImageField = () => {
  const t = useTranslations("InquiryModal");
  const { addToast } = useToast();
  const { field } = useController<InquiryFormValues, "images">({ name: "images" });
  const urls = useObjectURLs(field.value);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { ref: scrollRef, onMouseDown } = useHorizontalDragScroll();
  const countLabel = `(${field.value.length}/${INQUIRY_IMAGE_MAX_COUNT})`;

  const addImages = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    // 같은 파일을 지운 뒤 다시 고를 수 있도록 선택값을 비운다.
    event.target.value = "";
    if (files.length === 0) return;

    const isInvalid = files.some(
      (file) =>
        !INQUIRY_IMAGE_ACCEPT_TYPES.includes(file.type) || file.size > INQUIRY_IMAGE_MAX_BYTES
    );
    if (isInvalid) {
      addToast(t("imageUploadFailed"), "error");
      return;
    }
    if (field.value.length + files.length > INQUIRY_IMAGE_MAX_COUNT) {
      addToast(t("imageMaxCountWarning", { max: INQUIRY_IMAGE_MAX_COUNT }), "warning");
      return;
    }

    field.onChange([...field.value, ...files]);
    addToast(t("imageUploadSucceeded"), "success");
  };

  return (
    <div className="flex flex-col gap-1">
      <span className="text-body2-semibold text-layout-header-default">
        {t("imageLabel")}{" "}
        <span className="text-body2-medium text-layout-body-default">{countLabel}</span>
      </span>
      <input
        ref={fileInputRef}
        type="file"
        accept={INQUIRY_IMAGE_ACCEPT_TYPES.join(",")}
        multiple
        hidden
        onChange={addImages}
      />

      <div
        ref={scrollRef}
        onMouseDown={onMouseDown}
        role="region"
        aria-label={t("imageListLabel")}
        className="flex gap-4 no-scrollbar"
      >
        <button
          type="button"
          aria-label={`${t("imageLabel")} ${countLabel}`}
          onClick={() => fileInputRef.current?.click()}
          className={`${TILE_STYLE} flex-col gap-1 flex-center`}
        >
          <Icon name="Camera" size={32} className="text-neutralInversed-strong-default" />
          <span aria-hidden="true" className="text-caption1-regular text-layout-body-default">
            {countLabel}
          </span>
        </button>

        {urls.map((url, index) => (
          <div key={url} className={`${TILE_STYLE} relative overflow-hidden`}>
            <Image
              src={url}
              alt={t("imageAlt", { number: index + 1 })}
              fill
              sizes="104px"
              draggable={false}
              className="select-none object-cover"
            />
            {index === 0 && (
              <span className="absolute left-0 top-0 h-6 bg-flatGreen-500 px-[8.5px] text-caption1-semibold text-white flex-center">
                {t("imagePrimaryBadge")}
              </span>
            )}
            <button
              type="button"
              aria-label={t("imageDelete", { number: index + 1 })}
              onClick={() => field.onChange(field.value.filter((_, i) => i !== index))}
              className="absolute right-1 top-1"
            >
              <Icon name="XCircleFilled" size={22} />
            </button>
          </div>
        ))}
      </div>

      <p className="mt-3 text-caption1-regular text-layout-body-default">{t("imageGuide")}</p>
    </div>
  );
};

export default InquiryImageField;
