import Image from "next/image";
import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { useObjectURLs } from "@/hooks";
import { cn } from "@/utils";
import { CHAT_IMAGE_MAX_COUNT } from "../../../../_constants/CHAT_CONST";

interface ChatImageTrayProps {
  /** 고른 순서대로 쌓인 사진 파일. 같은 배열을 다시 넘겨야 미리보기 주소를 새로 만들지 않습니다. */
  files: File[];
  /** 보낼 사진으로 고른 파일. 배열 순서가 썸네일 원 안의 번호입니다. */
  selectedFiles: readonly File[];
  /** 썸네일을 눌러 보낼 사진에 넣거나 뺄 때 */
  onToggle: (file: File) => void;
  /** '모두 지우기'를 눌렀을 때 */
  onClearAll: () => void;
  /** 사진 추가 칸을 눌렀을 때 */
  onAdd: () => void;
}

/** 썸네일과 사진 추가 칸이 함께 쓰는 100px 틀 */
const TILE_CLASS_NAME = "relative size-[100px] shrink-0 overflow-hidden rounded-[10px]";

/**
 * 사진을 고른 뒤 입력 줄 위에 펼치는 사진 목록입니다. Figma `FNC-036_채팅_사진 전송 (선택중)_PC`를 따릅니다.
 *
 * @remarks
 * - 맨 위에 '사진 N / 5'(고른 장수 / 최대 장수)와 '모두 지우기'를, 아래에 100px 썸네일을 16px 간격으로 둡니다.
 * - 썸네일을 누르면 보낼 사진에 넣거나 뺍니다. 넣은 썸네일은 초록 테두리와 번호 원, 뺀 썸네일은 회색 테두리와 빈 원으로 그립니다.
 * - 최대 장수보다 적으면 맨 끝에 사진 추가 칸을 둡니다.
 * - 선택 테두리(#1eb87b)는 대응하는 테두리 토큰이 없어 값을 그대로 씁니다. 공통 `ImageSelectButton`은 크기(110px)와 빈 원 모양이 달라 쓰지 않았습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ChatImageTray
 *   files={files}
 *   selectedFiles={selectedFiles}
 *   onToggle={toggleFile}
 *   onClearAll={clearFiles}
 *   onAdd={openFilePicker}
 * />
 * ```
 */
const ChatImageTray = ({
  files,
  selectedFiles,
  onToggle,
  onClearAll,
  onAdd,
}: ChatImageTrayProps) => {
  const t = useTranslations("ChatImageTray");
  const urls = useObjectURLs(files);

  return (
    <div className="flex flex-col gap-5 border-t border-divider-default bg-white px-6 py-4">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-3">
          {/* Figma 18px Bold는 대응하는 타이포 토큰이 없어 h3에 굵기만 더한다. */}
          <span className="text-h3-semibold font-bold text-labelsVibrant-primary">
            {t("title")}
          </span>
          <span className="text-body1-medium text-brand-normal-default">
            {t("count", { selected: selectedFiles.length, max: CHAT_IMAGE_MAX_COUNT })}
          </span>
        </p>
        <button
          type="button"
          onClick={onClearAll}
          className="text-body2-medium text-labelsVibrant-secondary"
        >
          {t("clearAll")}
        </button>
      </div>

      <ul className="flex gap-4">
        {files.map((file, index) => {
          const order = selectedFiles.indexOf(file) + 1;
          const isSelected = order > 0;

          return (
            <li key={urls[index] ?? index}>
              <button
                type="button"
                aria-pressed={isSelected}
                aria-label={t("imageLabel", { index: index + 1 })}
                onClick={() => onToggle(file)}
                className={cn(TILE_CLASS_NAME, "bg-flatGray-25")}
              >
                {urls[index] && (
                  <Image src={urls[index]} alt="" fill sizes="100px" className="object-cover" />
                )}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-0 rounded-[10px]",
                    isSelected
                      ? "border-2 border-[#1eb87b]"
                      : "border border-neutral-normal-default"
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute right-1.5 top-1.5 size-5 rounded-full border border-white text-caption1-semibold text-white flex-center",
                    isSelected ? "bg-flatGreen-500" : "bg-flatGray-25/70"
                  )}
                >
                  {isSelected && order}
                </span>
              </button>
            </li>
          );
        })}
        {files.length < CHAT_IMAGE_MAX_COUNT && (
          <li>
            <button
              type="button"
              aria-label={t("add")}
              onClick={onAdd}
              className={cn(TILE_CLASS_NAME, "bg-flatGray-25 flex-center")}
            >
              <Icon name="Image" size={26} className="text-neutralInversed-normal-default" />
            </button>
          </li>
        )}
      </ul>
    </div>
  );
};

export default ChatImageTray;
