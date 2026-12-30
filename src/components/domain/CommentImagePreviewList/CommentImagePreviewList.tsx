"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/common";
import { useObjectURLs } from "@/hooks";

interface CommentImagePreviewListProps {
  /** 첨부한 이미지 파일. `useState`처럼 참조가 안정된 배열을 넘깁니다. */
  images: File[];
  /** 이미지의 삭제 버튼을 눌렀을 때 그 이미지의 순서와 함께 호출합니다. */
  onRemove: (index: number) => void;
}

/**
 * 댓글·답글 입력칸에 첨부한 이미지 미리 보기 줄입니다. Figma `FNC-033_댓글_답글_이미지첨부_PC`의 입력칸 안 `Image` 줄을 따릅니다.
 *
 * @remarks
 * - 80x80px 이미지를 20px 간격으로 늘어놓고, 각 이미지 오른쪽 위에 삭제 버튼을 둡니다.
 * - 공통 `InputField`의 `attachment`로 넘겨 입력칸 안쪽 맨 위에 그립니다.
 * - 고른 파일의 미리 보기 주소는 `useObjectURLs`로 만들고, 목록이 바뀌거나 사라지면 해제합니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <InputField
 *   name="content"
 *   attachment={
 *     images.length > 0 && (
 *       <CommentImagePreviewList
 *         images={images}
 *         onRemove={(index) => setImages(images.filter((_, i) => i !== index))}
 *       />
 *     )
 *   }
 * />
 * ```
 */
const CommentImagePreviewList = ({ images, onRemove }: CommentImagePreviewListProps) => {
  const t = useTranslations("CommentImagePreviewList");
  const urls = useObjectURLs(images);

  return (
    <ul aria-label={t("listAriaLabel")} className="flex gap-5">
      {urls.map((url, index) => (
        <li key={url} className="relative size-20 shrink-0 overflow-hidden rounded-[13.33px]">
          <Image
            src={url}
            alt={t("imageAlt", { number: index + 1 })}
            fill
            sizes="80px"
            className="object-cover"
          />
          {/* Figma 삭제 아이콘은 #5d5d5d 원에 1px #d9d9d9 테두리를 두른 모양이라, 원은 버튼으로 그리고 안의 X만 아이콘으로 쓴다.
              아이콘 영역(21.33px) 가운데가 이미지 오른쪽 위에서 13.33px 들어간 자리라 20px 버튼을 3.33px 띄운다. */}
          <button
            type="button"
            aria-label={t("deleteAriaLabel", { number: index + 1 })}
            onClick={() => onRemove(index)}
            className="absolute right-[3.33px] top-[3.33px] size-5 rounded-full border border-divider-default bg-flatGray-600 flex-center"
          >
            <Icon name="CommentImageClear" size={8.2} />
          </button>
        </li>
      ))}
    </ul>
  );
};

export default CommentImagePreviewList;
