"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Icon, ImageViewerModal } from "@/components";
import { cn } from "@/utils";
import type { ChatMessage } from "../../../../_types/ChatMessage";

/**
 * 사진 수별 줄 나눔. Figma 5장 시안(위 2장, 아래 3장)을 따르고, 나머지 장수는 같은 규칙으로 한 줄에 3장까지 둔다.
 */
const getRowSizes = (count: number) => {
  if (count === 4) return [2, 2];
  if (count === 5) return [2, 3];
  return [count];
};

/**
 * 사진 메시지의 사진 묶음입니다. Figma `FNC-036_채팅_사진 전송 (전송)_PC`, `(전송실패)_PC`를 따릅니다.
 *
 * @remarks
 * - 360px 너비 안에 사진을 8px 간격으로 줄마다 나눠 담고, 모서리는 16px입니다. 줄 높이는 114px이고, 한 장이면 237px로 크게 그립니다.
 * - Figma는 5장만 그렸습니다. 4장은 2장씩 두 줄, 3장 이하는 한 줄로 그립니다.
 * - 올라가는 중(`SENDING`)이면 사진을 흐리게 하고 아래에 로딩 아이콘을 둡니다. 실패(`FAILED`)면 흐린 사진 가운데에 다시 보내기 버튼을 둡니다.
 * - 보낸 사진을 누르면 공통 `ImageViewerModal`로 그 사진부터 크게 보여 줍니다. 올라가는 중이거나 실패한 사진은 누를 수 없습니다.
 * - 다시 보내기 아이콘은 Figma `arrow-rotate-left-02`를 내려받은 `ArrowRotateLeft`이고, 로딩 아이콘은 Figma와 같은 회색인 `LoadingGray`입니다.
 *
 * @param message - 사진 메시지 값
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ChatImageGroup message={message} />
 * ```
 */
const ChatImageGroup = ({ message }: { message: ChatMessage }) => {
  const t = useTranslations("ChatImageGroup");
  const imageUrls = message.imageUrls ?? [];
  const isPending = message.status !== undefined;
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  let start = 0;
  const rows = getRowSizes(imageUrls.length).map((size) => {
    const row = imageUrls
      .slice(start, start + size)
      .map((src, offset) => ({ src, index: start + offset }));
    start += size;
    return row;
  });

  return (
    <div className="flex flex-col items-end gap-2">
      <div className="relative flex w-[360px] flex-col gap-2">
        {rows.map((row) => (
          <div key={row[0].index} className="flex gap-2">
            {row.map(({ src, index }) => (
              <button
                key={index}
                type="button"
                disabled={isPending}
                aria-label={t("open", { index: index + 1 })}
                onClick={() => setViewerIndex(index)}
                className={cn(
                  "relative flex-1 overflow-hidden rounded-2xl bg-flatGray-50",
                  imageUrls.length === 1 ? "h-[237px]" : "h-[114px]"
                )}
              >
                <Image
                  src={src}
                  alt={t("imageAlt", { index: index + 1 })}
                  fill
                  sizes="180px"
                  className={cn("object-cover", isPending && "opacity-50")}
                />
              </button>
            ))}
          </div>
        ))}
        {message.status === "FAILED" && (
          // TODO(수현): 사진 전송 API를 옮길 때 실패한 사진을 다시 보낸다.
          <button
            type="button"
            aria-label={t("retry")}
            className="absolute left-1/2 top-1/2 size-[42px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white flex-center"
          >
            <Icon name="ArrowRotateLeft" size={30} />
          </button>
        )}
      </div>
      {message.status === "SENDING" && (
        <span role="status" className="h-[42px] w-12 rounded-full bg-flatGray-25/70 flex-center">
          <Icon name="LoadingGray" size={24} className="animate-spin" />
          <span className="sr-only">{t("sending")}</span>
        </span>
      )}
      {viewerIndex !== null && (
        <ImageViewerModal
          imageUrls={imageUrls}
          currentIndex={viewerIndex}
          onIndexChange={setViewerIndex}
          onClose={() => setViewerIndex(null)}
        />
      )}
    </div>
  );
};

export default ChatImageGroup;
