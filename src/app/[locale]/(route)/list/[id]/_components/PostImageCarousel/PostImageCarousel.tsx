"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/common";
import { cn } from "@/utils";
import PostImageViewer from "./_internal/PostImageViewer/PostImageViewer";

const NAV_BUTTON_STYLE =
  "absolute top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-lg bg-flatGray-800/50 text-white";

const NAV_BUTTONS = [
  { direction: -1, label: "previous", className: "left-5", icon: "ChevronLeft" },
  { direction: 1, label: "next", className: "right-5", icon: "ChevronRight" },
] as const;

/**
 * 게시글 상세 왼쪽의 사진 캐러셀입니다. Figma 게시글 상세 시안의 `Image Carousel`을 따릅니다.
 *
 * @remarks
 * - 크기는 Figma대로 525x541px이고, 사진은 칸을 채우도록 잘라 보여 줍니다.
 * - 사진이 두 장 이상일 때만 이전·다음 버튼과 아래쪽 점을 보여 줍니다. 버튼은 끝에서 처음으로 돌아갑니다.
 * - 점을 누르면 그 사진으로 바로 이동합니다.
 * - 사진을 누르면 지금 사진부터 `PostImageViewer`로 화면 전체에 크게 보여 줍니다. 뷰어에서 바꾼 사진은 닫은 뒤 캐러셀에도 남습니다.
 *
 * @param imageUrls - 보여 줄 사진 주소. 첫 장이 처음 보입니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostImageCarousel imageUrls={post.imageUrls} />
 * ```
 */
const PostImageCarousel = ({ imageUrls }: { imageUrls: readonly string[] }) => {
  const t = useTranslations("PostImageCarousel");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const hasMultiple = imageUrls.length > 1;

  const move = (direction: -1 | 1) => {
    setCurrentIndex((prev) => (prev + direction + imageUrls.length) % imageUrls.length);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t("label")}
      className="relative h-[541px] w-[525px] shrink-0 overflow-hidden rounded-lg bg-fill-neutral-strong-default"
    >
      {imageUrls[currentIndex] && (
        <button
          type="button"
          aria-label={t("openViewer")}
          onClick={() => setIsViewerOpen(true)}
          className="absolute inset-0 cursor-zoom-in"
        >
          <Image
            src={imageUrls[currentIndex]}
            alt={t("imageAlt", { index: currentIndex + 1, total: imageUrls.length })}
            fill
            sizes="525px"
            priority={currentIndex === 0}
            draggable={false}
            className="object-cover"
          />
        </button>
      )}

      {hasMultiple && (
        <>
          {NAV_BUTTONS.map(({ direction, label, className, icon }) => (
            <button
              key={label}
              type="button"
              aria-label={t(label)}
              onClick={() => move(direction)}
              className={cn(NAV_BUTTON_STYLE, className)}
            >
              <Icon name={icon} size={24} />
            </button>
          ))}

          <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
            {imageUrls.map((url, index) => (
              <button
                key={`${url}-${index}`}
                type="button"
                aria-label={t("goTo", { index: index + 1 })}
                aria-current={index === currentIndex}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  "size-2 rounded-full bg-flatGray-800",
                  index !== currentIndex && "opacity-50"
                )}
              />
            ))}
          </div>
        </>
      )}

      {isViewerOpen && (
        <PostImageViewer
          imageUrls={imageUrls}
          currentIndex={currentIndex}
          onIndexChange={setCurrentIndex}
          onClose={() => setIsViewerOpen(false)}
        />
      )}
    </section>
  );
};

export default PostImageCarousel;
