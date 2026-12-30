import Image from "next/image";
import { useTranslations } from "next-intl";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Icon } from "@/components";
import { cn } from "@/utils";

interface SortableImageThumbnailProps {
  /** 정렬에 쓰는 고유 값입니다. 미리보기 URL을 그대로 넘깁니다. */
  id: string;
  /** 미리보기 URL */
  url: string;
  /** 목록 안의 순서입니다. 0이면 대표 뱃지를 붙입니다. */
  index: number;
  /** 삭제 버튼을 누르면 이 썸네일의 순서를 넘깁니다. */
  onRemove: (index: number) => void;
}

/**
 * 글쓰기 이미지 첨부 영역에서 끌어서 순서를 바꿀 수 있는 157px 썸네일입니다. FI-FE `ImagePreviewList`의 정렬 방식을 따릅니다.
 *
 * @remarks
 * - `DndContext`와 `SortableContext` 안에서만 씁니다. 첫 자리로 옮긴 이미지가 대표 이미지가 됩니다.
 * - 썸네일을 누르면 바깥 목록의 가로 드래그 스크롤이 함께 움직이지 않도록 `mousedown` 전파를 막습니다.
 * - 삭제 버튼은 포인터와 키보드 입력이 정렬 시작으로 이어지지 않도록 전파를 막습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <SortableImageThumbnail id={url} url={url} index={index} onRemove={removeImage} />
 * ```
 */
const SortableImageThumbnail = ({ id, url, index, onRemove }: SortableImageThumbnailProps) => {
  const t = useTranslations("WriteForm");
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
  });
  const number = index + 1;

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      aria-label={t("imageReorder", { number })}
      onMouseDown={(event) => event.stopPropagation()}
      className={cn(
        "relative size-[157px] shrink-0 cursor-grab touch-none overflow-hidden rounded-[10px] bg-fill-neutral-strong-default",
        isDragging && "z-10 cursor-grabbing opacity-80"
      )}
      {...attributes}
      {...listeners}
    >
      <Image
        src={url}
        alt={t("imageAlt", { number })}
        fill
        sizes="157px"
        draggable={false}
        className="pointer-events-none select-none object-cover"
      />
      {index === 0 && (
        <span className="pointer-events-none absolute left-0 top-0 bg-flatGreen-500 px-[15px] py-1.5 text-body1-semibold text-white">
          {t("imagePrimaryBadge")}
        </span>
      )}
      <button
        type="button"
        aria-label={t("imageDelete", { number })}
        onPointerDown={(event) => event.stopPropagation()}
        onKeyDown={(event) => event.stopPropagation()}
        onClick={() => onRemove(index)}
        className="absolute right-2.5 top-2.5"
      >
        <Icon name="XCircleFilled" size={30} />
      </button>
    </div>
  );
};

export default SortableImageThumbnail;
