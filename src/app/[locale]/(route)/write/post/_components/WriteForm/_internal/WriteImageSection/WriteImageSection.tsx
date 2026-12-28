import { useRef } from "react";
import type { ChangeEvent } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";
import { Icon } from "@/components";
import { useToast } from "@/context/ToastContext";
import { useHorizontalDragScroll, useObjectURLs } from "@/hooks";
import {
  WRITE_IMAGE_ACCEPT_TYPES,
  WRITE_IMAGE_MAX_BYTES,
  WRITE_IMAGE_MAX_COUNT,
} from "../../../../_constants/WRITE_CONST";
import type { PostWriteFormValues } from "../../../../_types/PostWriteFormValues";

/**
 * 글쓰기 폼 맨 위의 이미지 첨부 영역입니다. Figma `FNC-024_게시글_이미지첨부_성공_PC`를 따릅니다.
 *
 * @remarks
 * - 첨부 버튼을 누르면 파일 선택 창을 열고, 고른 파일을 폼 값 `images` 뒤에 붙입니다. 버튼 안에는 `(2/5)`처럼 첨부 장수를 보여 줍니다.
 * - 한 번에 고른 파일 중 하나라도 jpg, jpeg, png가 아니거나 10MB를 넘으면 아무것도 붙이지 않고 실패 토스트를 띄웁니다.
 *   붙이면 5장을 넘는 경우에는 FI-FE처럼 경고 토스트를 띄우고 붙이지 않습니다. 모두 붙이면 성공 토스트를 띄웁니다.
 * - 첨부한 이미지는 버튼 오른쪽에 157px 썸네일로 보여 주고, 첫 장에 대표 뱃지를 붙입니다. 썸네일마다 오른쪽 위 삭제 버튼이 있습니다.
 * - 썸네일이 폼 너비를 넘으면 가로 스크롤되며, 마우스로 끌어서도 넘길 수 있습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <WriteImageSection />
 * ```
 */
const WriteImageSection = () => {
  const t = useTranslations("WriteForm");
  const { addToast } = useToast();
  const { control, setValue } = useFormContext<PostWriteFormValues>();
  const images = useWatch({ control, name: "images" });
  const urls = useObjectURLs(images);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { ref: scrollRef, onMouseDown } = useHorizontalDragScroll();

  const count = images.length;

  const updateImages = (next: File[]) => setValue("images", next, { shouldDirty: true });

  const addImages = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    // 같은 파일을 지운 뒤 다시 고를 수 있도록 선택값을 비운다.
    event.target.value = "";
    if (files.length === 0) return;

    const isInvalid = files.some(
      (file) => !WRITE_IMAGE_ACCEPT_TYPES.includes(file.type) || file.size > WRITE_IMAGE_MAX_BYTES
    );
    if (isInvalid) {
      addToast(t("imageUploadFailed"), "error");
      return;
    }

    if (count + files.length > WRITE_IMAGE_MAX_COUNT) {
      addToast(t("imageMaxCountWarning", { max: WRITE_IMAGE_MAX_COUNT }), "warning");
      return;
    }

    updateImages([...images, ...files]);
    addToast(t("imageUploadSucceeded"), "success");
  };

  const removeImage = (index: number) => updateImages(images.filter((_, i) => i !== index));

  return (
    <section className="flex flex-col gap-4">
      <input
        ref={fileInputRef}
        type="file"
        accept={WRITE_IMAGE_ACCEPT_TYPES.join(",")}
        multiple
        hidden
        onChange={addImages}
      />

      <div
        ref={scrollRef}
        onMouseDown={onMouseDown}
        className="flex gap-4 no-scrollbar"
        role="region"
        aria-label={t("imageListLabel")}
      >
        <button
          type="button"
          aria-label={t("imageButtonLabel", { count, max: WRITE_IMAGE_MAX_COUNT })}
          onClick={() => fileInputRef.current?.click()}
          className="size-[157px] shrink-0 flex-col gap-1 rounded-[10px] bg-fill-neutral-strong-default flex-center"
        >
          <Icon name="Camera" size={32} className="text-neutralInversed-strong-default" />
          <span aria-hidden="true" className="text-body2-regular text-layout-body-default">
            ({count}/{WRITE_IMAGE_MAX_COUNT})
          </span>
        </button>

        {urls.map((url, index) => (
          <div
            key={url}
            className="relative size-[157px] shrink-0 overflow-hidden rounded-[10px] bg-fill-neutral-strong-default"
          >
            <Image
              src={url}
              alt={t("imageAlt", { number: index + 1 })}
              fill
              sizes="157px"
              draggable={false}
              className="object-cover"
            />
            {index === 0 && (
              <span className="absolute left-0 top-0 bg-flatGreen-500 px-[15px] py-1.5 text-body1-semibold text-white">
                {t("imagePrimaryBadge")}
              </span>
            )}
            <button
              type="button"
              aria-label={t("imageDelete", { number: index + 1 })}
              onMouseDown={(event) => event.stopPropagation()}
              onClick={() => removeImage(index)}
              className="absolute right-2.5 top-2.5"
            >
              <Icon name="XCircleFilled" size={30} />
            </button>
          </div>
        ))}
      </div>

      <p className="text-body2-regular text-neutral-normal-placeholder">{t("imageGuide")}</p>
    </section>
  );
};

export default WriteImageSection;
