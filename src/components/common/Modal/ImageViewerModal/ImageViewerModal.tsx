"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useModalLockAndEsc } from "@/hooks";
import { cn } from "@/utils";
import Icon from "../../Icon/Icon";

// Figma 시안의 닫기·이전·다음 아이콘은 모두 흰색 70% 불투명도다.
const ICON_BUTTON_STYLE = "text-white/70 flex-center";

const NAV_BUTTONS = [
  { direction: -1, label: "previous", icon: "ChevronLeft" },
  { direction: 1, label: "next", icon: "ChevronRight" },
] as const;

interface ImageViewerModalProps {
  /** 보여 줄 사진 주소 */
  imageUrls: readonly string[];
  /** 지금 보여 주는 사진 순서 */
  currentIndex: number;
  /** 이전·다음 버튼, 점, 좌우 방향키로 사진을 바꿀 때 바뀔 순서와 함께 호출합니다. */
  onIndexChange: (index: number) => void;
  /** 닫기 버튼이나 Esc를 눌렀을 때 호출합니다. */
  onClose: () => void;
}

/**
 * 사진을 화면 전체에 크게 보여 주는 뷰어입니다. Figma `FNC-029_게시글_상세조회_이미지 선택_PC`를 따르고, 게시글 상세 캐러셀과 채팅 사진에서 함께 씁니다.
 *
 * @remarks
 * - 화면 전체를 어두운 바탕(`bg-dimOpaque`)으로 덮고, 위 100px 줄 오른쪽에 닫기 버튼, 그 아래 680px 칸에 사진을 잘리지 않게 맞춰 보여 줍니다.
 * - 사진이 두 장 이상이면 사진 칸 가운데 640px 너비 양 끝에 이전·다음 버튼을, 사진 칸 40px 아래에 점을 둡니다. 캐러셀처럼 끝에서 처음으로 돌아갑니다.
 * - 열려 있는 동안 페이지 스크롤을 막고, Esc로 닫고 좌우 방향키로 사진을 바꿉니다.
 * - 열림 여부와 순서는 부모가 관리하고, 열려 있을 때만 그립니다. 캐러셀과 같은 상태를 넘기면 뷰어에서 바꾼 사진이 닫은 뒤에도 캐러셀에 그대로 남습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * {isViewerOpen && (
 *   <ImageViewerModal
 *     imageUrls={imageUrls}
 *     currentIndex={currentIndex}
 *     onIndexChange={setCurrentIndex}
 *     onClose={() => setIsViewerOpen(false)}
 *   />
 * )}
 * ```
 */
const ImageViewerModal = ({
  imageUrls,
  currentIndex,
  onIndexChange,
  onClose,
}: ImageViewerModalProps) => {
  const t = useTranslations("ImageViewerModal");
  const hasMultiple = imageUrls.length > 1;

  const move = (direction: -1 | 1) =>
    onIndexChange((currentIndex + direction + imageUrls.length) % imageUrls.length);

  useModalLockAndEsc({ isOpen: true, onClose });

  useEffect(() => {
    if (!hasMultiple) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("label")}
      className="fixed inset-0 z-50 flex flex-col bg-dimOpaque"
    >
      <div className="relative h-[100px] shrink-0">
        <button
          type="button"
          aria-label={t("close")}
          onClick={onClose}
          autoFocus
          className={cn(ICON_BUTTON_STYLE, "absolute right-10 top-[38px] size-6")}
        >
          <Icon name="X01" size={24} />
        </button>
      </div>

      <div className="relative h-[680px] w-full shrink-0">
        {imageUrls[currentIndex] && (
          <Image
            src={imageUrls[currentIndex]}
            alt={t("imageAlt", { index: currentIndex + 1, total: imageUrls.length })}
            fill
            sizes="100vw"
            draggable={false}
            className="object-contain"
          />
        )}

        {hasMultiple && (
          <div className="absolute left-1/2 top-1/2 flex w-[640px] -translate-x-1/2 -translate-y-1/2 justify-between">
            {NAV_BUTTONS.map(({ direction, label, icon }) => (
              <button
                key={label}
                type="button"
                aria-label={t(label)}
                onClick={() => move(direction)}
                className={cn(ICON_BUTTON_STYLE, "size-10")}
              >
                <Icon name={icon} size={40} />
              </button>
            ))}
          </div>
        )}
      </div>

      {hasMultiple && (
        <div className="mt-10 flex justify-center gap-2">
          {imageUrls.map((url, index) => (
            <button
              key={`${url}-${index}`}
              type="button"
              aria-label={t("goTo", { index: index + 1 })}
              aria-current={index === currentIndex}
              onClick={() => onIndexChange(index)}
              className={cn(
                "size-2 rounded-full",
                index === currentIndex ? "bg-white" : "bg-white/50"
              )}
            />
          ))}
        </div>
      )}
    </div>,
    document.body
  );
};

export default ImageViewerModal;
