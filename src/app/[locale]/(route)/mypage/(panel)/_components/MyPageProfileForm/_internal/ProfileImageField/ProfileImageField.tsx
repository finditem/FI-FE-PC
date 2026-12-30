"use client";

import { ChangeEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ConfirmModal, Icon, KebabMenu } from "@/components";
import type { KebabMenuItem } from "@/components";
import { usePopoverOutsideClose } from "@/hooks";

/**
 * 프로필 사진과 사진을 바꾸는 카메라 버튼입니다. Figma `FNC-048_마이페이지_홈_프로필 설정_PC`(21801:205627)를 따릅니다.
 *
 * @remarks
 * - 카메라 버튼을 누르면 앨범에서 선택, 이미지 삭제 메뉴가 열립니다. 지울 사진이 없으면 삭제 항목은 보이지 않습니다.
 * - 메뉴는 바깥을 누르거나 Esc를 누르면 닫힙니다. 삭제는 확인 모달을 거칩니다.
 * - 사진이 없으면 기본 프로필 아이콘을 그립니다.
 *
 * @author jikwon
 */

interface ProfileImageFieldProps {
  /** 보여 줄 사진 주소. 고른 파일의 미리 보기 주소도 받습니다. */
  imageUrl: string | null;
  /** 앨범에서 사진을 골랐을 때 실행할 함수 */
  onSelect: (file: File) => void;
  /** 확인 모달에서 삭제하기를 눌렀을 때 실행할 함수 */
  onDelete: () => void;
}

/**
 * @example
 * ```tsx
 * <ProfileImageField imageUrl={previewUrl} onSelect={selectImage} onDelete={deleteImage} />
 * ```
 */
const ProfileImageField = ({ imageUrl, onSelect, onDelete }: ProfileImageFieldProps) => {
  const t = useTranslations("MyPageProfileForm");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  usePopoverOutsideClose(isMenuOpen, anchorRef, menuRef, () => setIsMenuOpen(false));

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      buttonRef.current?.focus();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // 같은 파일을 다시 골라도 change 이벤트가 일어나도록 값을 비운다.
    event.target.value = "";
    if (file) onSelect(file);
  };

  const openAlbum = () => {
    setIsMenuOpen(false);
    fileInputRef.current?.click();
    buttonRef.current?.focus();
  };

  const openConfirm = () => {
    setIsMenuOpen(false);
    setIsConfirmOpen(true);
  };

  const closeConfirm = () => {
    setIsConfirmOpen(false);
    buttonRef.current?.focus();
  };

  const confirmDelete = () => {
    closeConfirm();
    onDelete();
  };

  const menuItems: KebabMenuItem[] = [{ text: t("chooseFromAlbum"), onClick: openAlbum }];
  if (imageUrl) menuItems.push({ text: t("deletePhoto"), danger: true, onClick: openConfirm });

  return (
    <div className="py-[30px] flex-center">
      <div className="relative">
        <div className="relative size-20 overflow-hidden rounded-full">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={t("profileAlt")}
              fill
              sizes="80px"
              className="object-cover"
            />
          ) : (
            <Icon name="UserProfile" size={80} />
          )}
        </div>
        <div ref={anchorRef} className="absolute bottom-0 right-0">
          <button
            ref={buttonRef}
            type="button"
            aria-label={t("changePhotoAriaLabel")}
            aria-expanded={isMenuOpen}
            aria-haspopup="menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="size-7 rounded-full shadow-[0_0_12px_rgba(0,0,0,0.04)] bg-fill-neutral-strong-default flex-center"
          >
            <Icon name="CameraBorder" size={16} />
          </button>
        </div>

        {isMenuOpen && (
          <div ref={menuRef} className="absolute -right-px top-[87px] z-20">
            <KebabMenu items={menuItems} />
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png, image/jpeg"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      <ConfirmModal
        title={t("deleteConfirmTitle")}
        content={t("deleteConfirmDescription")}
        isOpen={isConfirmOpen}
        onClose={closeConfirm}
        onCancel={closeConfirm}
        onConfirm={confirmDelete}
        confirmLabel={t("deleteConfirmSubmit")}
      />
    </div>
  );
};

export default ProfileImageField;
