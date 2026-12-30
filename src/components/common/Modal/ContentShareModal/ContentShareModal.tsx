"use client";

import Image from "next/image";
import { useId } from "react";
import { useTranslations } from "next-intl";
import { useToast } from "@/context/ToastContext";
import { MetaDataItemWithLink, ObjectType, ShareId } from "@/types/MetaDataType";
import { executeShare } from "@/utils";
import Button from "../../Buttons/Button/Button";
import ModalLayout from "../_internal/ModalLayout/ModalLayout";

/** 공유 방식 버튼. 라벨은 `ContentShareModal` 번역 네임스페이스의 `{id}Label` 키다. */
const SHARE_OPTIONS = [
  { id: "kakao", src: "/share/share-kakao.svg" },
  { id: "native", src: "/share/share-native.svg" },
  { id: "copy", src: "/share/share-copy.svg" },
] as const satisfies readonly { id: ShareId; src: string }[];

/**
 * 게시글·공지를 카카오톡, 기기 공유, 링크 복사로 공유하는 모달입니다. Figma 게시글 상세 공유 시안(`FNC-029_게시글_상세조회_공유_PC`)과 FI-FE `ContentShareModal`을 따릅니다.
 *
 * @remarks
 * - 어두운 배경 위 모서리 10px, 너비 390px 카드에 제목, 60px 원형 공유 버튼 세 개, 닫기 버튼을 둡니다.
 * - 공유 버튼을 누르면 공유를 실행하고 모달을 닫습니다. 링크 복사 결과 토스트가 어두운 배경에 가리지 않게 하기 위함이며, Figma 공유 성공·실패 시안도 모달이 닫힌 화면입니다.
 * - 카카오톡 공유는 `[locale]/layout.tsx`에서 불러오는 카카오 SDK를 씁니다.
 * - ESC 키와 배경 클릭, 닫기 버튼은 `onClose`를 호출합니다.
 *
 * @author jikwon
 * @author suhyeon (PC)
 */

interface ContentShareModalProps {
  /** 모달 열림 여부 */
  isOpen: boolean;
  /** 닫기 핸들러 (닫기 버튼, ESC, 배경 클릭) */
  onClose: () => void;
  /** 공유할 제목, 요약, 링크 등 */
  metaData: MetaDataItemWithLink;
  /** 카카오 공유 템플릿. 위치가 있는 게시글은 `location`을 씁니다. */
  objectType: ObjectType;
}

/**
 * @example
 * ```tsx
 * <ContentShareModal
 *   isOpen={isShareOpen}
 *   onClose={() => setIsShareOpen(false)}
 *   metaData={metaData}
 *   objectType="location"
 * />
 * ```
 */

const ContentShareModal = ({ isOpen, onClose, metaData, objectType }: ContentShareModalProps) => {
  const t = useTranslations("ContentShareModal");
  const { addToast } = useToast();
  const titleId = useId();

  const share = (id: ShareId) => {
    executeShare({
      id,
      metaData,
      objectType,
      addToast,
      copyMessages: { success: t("copySuccess"), error: t("copyError") },
      kakaoWebViewButtonLabel: t("kakaoWebViewButton"),
    });
    onClose();
  };

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      labelledBy={titleId}
      roundedClassName="rounded-[10px]"
      className="w-[390px] gap-12 px-7 py-10"
    >
      <h2 id={titleId} className="text-center text-h3-semibold text-layout-header-default">
        {t("title")}
      </h2>

      <div className="flex justify-center gap-[18px]">
        {SHARE_OPTIONS.map(({ id, src }) => (
          <button
            key={id}
            type="button"
            onClick={() => share(id)}
            className="w-[60px] select-none gap-2 flex-col-center"
          >
            <Image src={src} alt="" width={60} height={60} draggable={false} />
            <span className="whitespace-nowrap text-body2-semibold text-neutral-strong-default">
              {t(`${id}Label`)}
            </span>
          </button>
        ))}
      </div>

      <Button variant="outlined" size="big" onClick={onClose} className="w-full">
        {t("close")}
      </Button>
    </ModalLayout>
  );
};

export default ContentShareModal;
