"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/utils";
import { CHAT_IMAGE_MAX_COUNT } from "../../_constants/CHAT_CONST";
import ChatImageTray from "./_internal/ChatImageTray/ChatImageTray";

/** FI-FE `InputChat`과 같은 메시지 최대 길이 */
const MAX_MESSAGE_LENGTH = 255;

/** 사진 버튼과 전송 버튼이 함께 쓰는 44px 원형 틀 */
const ROUND_BUTTON_CLASS_NAME = "size-11 shrink-0 rounded-full flex-center";

/**
 * 채팅방 맨 아래 메시지 입력 줄입니다. Figma `Action`(80px)과 FI-FE `InputChat`을 따릅니다.
 *
 * @remarks
 * - 왼쪽부터 사진 버튼, 입력칸, 전송 버튼을 8px 간격으로 둡니다. 세 요소는 아래에 맞춰, 입력칸이 늘어나도 버튼은 아래에 남습니다.
 * - 입력칸은 내용에 맞춰 최대 120px까지 늘어나고, 넘으면 안에서 스크롤됩니다.
 * - Enter로 보내고 Shift+Enter로 줄을 바꿉니다. 한글을 조합하는 중에 누른 Enter는 보내지 않습니다.
 * - 내용이 공백뿐이면 전송 버튼을 끕니다. 이때 Figma처럼 버튼 색은 그대로 둡니다.
 * - 사진 버튼을 누르면 파일 선택 창을 열고, 고른 사진을 입력 줄 위 `ChatImageTray`에 펼칩니다. 새로 고른 사진은 바로 보낼 사진에 넣습니다.
 *   최대 5장을 넘거나 사진이 아닌 파일을 고르면 넘는 만큼은 붙이지 않고 경고 토스트를 띄웁니다.
 * - 사진을 펼친 동안에는 전송 버튼이 Figma처럼 '사진 N장 전송' 버튼으로 바뀌고, 보낼 사진이 없으면 꺼집니다. 이때 Enter도 사진을 보냅니다.
 * - 상대가 탈퇴해 `isDisabled`면 입력칸과 버튼을 모두 끄고, Figma처럼 안내 문구를 연한 회색(#9d9d9d)으로, 전송 버튼을 연한 초록(#98e3bd, 90%)으로 그립니다.
 *
 * @param isDisabled - 메시지를 보낼 수 없는 채팅방인지 여부 (default: false)
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ChatInput />
 * <ChatInput isDisabled />
 * ```
 */
const ChatInput = ({ isDisabled = false }: { isDisabled?: boolean }) => {
  const t = useTranslations("ChatInput");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const { addToast } = useToast();
  const hasFiles = files.length > 0;

  const resizeTextarea = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight}px`;
  };

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(event.target.value);
    resizeTextarea();
  };

  const openFilePicker = () => fileInputRef.current?.click();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(event.target.files ?? []);
    // 같은 파일을 다시 골라도 change가 일어나도록 비운다.
    event.target.value = "";
    const images = picked.filter((file) => file.type.startsWith("image/"));
    const added = images.slice(0, CHAT_IMAGE_MAX_COUNT - files.length);

    if (added.length < picked.length)
      addToast(t("imageLimit", { max: CHAT_IMAGE_MAX_COUNT }), "warning");
    if (added.length === 0) return;
    setFiles([...files, ...added]);
    setSelectedFiles([...selectedFiles, ...added]);
  };

  const toggleFile = (file: File) => {
    setSelectedFiles(
      selectedFiles.includes(file)
        ? selectedFiles.filter((selected) => selected !== file)
        : [...selectedFiles, file]
    );
  };

  const clearFiles = () => {
    setFiles([]);
    setSelectedFiles([]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (hasFiles) {
      if (selectedFiles.length === 0) return;
      // TODO(수현): 사진 전송 API(`useSendImage`)를 옮길 때 고른 순서대로 보내고, 성공하면 비운다.
      clearFiles();
      return;
    }
    if (!message.trim()) return;
    // TODO(수현): 채팅 소켓을 옮길 때 FI-FE `useChatMessageSubmit`처럼 메시지를 보내고, 성공하면 비운다.
    setMessage("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  };

  return (
    <div className="shrink-0">
      {hasFiles && (
        <ChatImageTray
          files={files}
          selectedFiles={selectedFiles}
          onToggle={toggleFile}
          onClearAll={clearFiles}
          onAdd={openFilePicker}
        />
      )}
      <form onSubmit={handleSubmit} className="flex items-end gap-2 bg-white px-4 py-3">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={handleFileChange}
        />
        <button
          type="button"
          aria-label={t("attachImage")}
          disabled={isDisabled || files.length >= CHAT_IMAGE_MAX_COUNT}
          onClick={openFilePicker}
          className={cn(ROUND_BUTTON_CLASS_NAME, "bg-flatGray-25")}
        >
          <Icon
            name="Image"
            size={20}
            className={
              isDisabled
                ? "text-neutralInversed-normal-disabled"
                : "text-neutralInversed-normal-default"
            }
          />
        </button>
        <textarea
          ref={textareaRef}
          rows={1}
          value={message}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          maxLength={MAX_MESSAGE_LENGTH}
          disabled={isDisabled}
          aria-label={t("messageLabel")}
          placeholder={isDisabled ? t("placeholderWithdrawn") : t("placeholder")}
          className="max-h-[120px] min-h-11 min-w-0 flex-1 resize-none rounded-[24px] bg-flatGray-25 px-4 py-2.5 text-body1-medium text-layout-header-default caret-flatGray-600 outline-none pc-scrollbar placeholder:text-neutral-normal-placeholder disabled:placeholder:text-neutral-normal-disabled"
        />
        {hasFiles ? (
          <button
            type="submit"
            disabled={selectedFiles.length === 0}
            className="flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-body1-semibold text-brand-subtle-default transition-colors bg-fill-brand-strong-default enabled:hover:bg-fill-brand-strong-hover enabled:active:bg-fill-brand-strong-pressed disabled:bg-fill-brand-strong-disabled"
          >
            {t("sendImages", { count: selectedFiles.length })}
            <Icon name="SendArrow" size={20} className="text-white" />
          </button>
        ) : (
          <button
            type="submit"
            aria-label={t("send")}
            disabled={isDisabled || !message.trim()}
            className={cn(
              ROUND_BUTTON_CLASS_NAME,
              "transition-colors enabled:hover:bg-fill-brand-normal-hover enabled:active:bg-fill-brand-normal-pressed",
              isDisabled ? "bg-fill-brand-normal-disabled" : "bg-fill-brand-normal-default"
            )}
          >
            <Icon name="SendArrow" size={20} className="text-white" />
          </button>
        )}
      </form>
    </div>
  );
};

export default ChatInput;
