"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { cn } from "@/utils";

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
  const [message, setMessage] = useState("");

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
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
    <form onSubmit={handleSubmit} className="flex shrink-0 items-end gap-2 bg-white px-4 py-3">
      {/* TODO(수현): 사진 전송 시안을 옮길 때 이 버튼으로 사진을 고르게 한다. */}
      <button
        type="button"
        aria-label={t("attachImage")}
        disabled={isDisabled}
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
    </form>
  );
};

export default ChatInput;
