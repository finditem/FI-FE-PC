import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { WRITE_IMAGE_MAX_COUNT } from "../../../../_constants/WRITE_CONST";

/**
 * 글쓰기 폼 맨 위의 이미지 첨부 영역입니다. 첨부 버튼과 첨부 규칙 안내를 보여 줍니다.
 *
 * @remarks
 * - 버튼 안에 첨부한 장수와 최대 장수(5장)를 `(0/5)`처럼 보여 줍니다.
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
  // TODO(수현): 이미지 첨부를 옮길 때 FI-FE `WriteImageSection`처럼 파일을 고르고 썸네일 목록과 첨부 장수를 연결한다.
  const count = 0;

  return (
    <section className="flex flex-col gap-4">
      <button
        type="button"
        aria-label={t("imageButtonLabel", { count, max: WRITE_IMAGE_MAX_COUNT })}
        className="size-[157px] flex-col gap-1 rounded-[10px] bg-fill-neutral-strong-default flex-center"
      >
        <Icon name="Camera" size={32} className="text-neutralInversed-strong-default" />
        <span aria-hidden="true" className="text-body2-regular text-layout-body-default">
          ({count}/{WRITE_IMAGE_MAX_COUNT})
        </span>
      </button>
      <p className="text-body2-regular text-neutral-normal-placeholder">{t("imageGuide")}</p>
    </section>
  );
};

export default WriteImageSection;
