"use client";

import { useId } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/utils";
import Button from "../../Buttons/Button/Button";
import { BASE_STYLES, VARIANT_STYLES } from "../../Buttons/Button/constantButton";
import Icon from "../../Icon/Icon";
import ModalLayout from "../_internal/ModalLayout/ModalLayout";

interface ManualModalProps {
  /** 모달 열림 여부 */
  isOpen: boolean;
  /** 다음에 볼게요, 배경 클릭, Esc로 닫을 때 호출합니다. */
  onClose: () => void;
}

/**
 * 게시글을 등록한 뒤 유실물 매뉴얼을 권하는 모달입니다. Figma `FNC-022_게시글_작성_메뉴얼_PC`와 FI-FE `ManualPopup`을 따릅니다.
 *
 * @remarks
 * - 어두운 배경 위 390px, 모서리 16px 카드에 책 아이콘, 안내 문구, 매뉴얼 보러가기 버튼과 다음에 볼게요 버튼을 둡니다.
 * - 매뉴얼 보러가기는 `/manual`로 이동하는 링크입니다. 다음에 볼게요, 배경 클릭, Esc는 `onClose`를 호출합니다.
 * - Figma 버튼은 공통 Button 크기와 글자 크기가 달라(매뉴얼 보러가기 48px에 18px 글자, 다음에 볼게요 36px에 14px 글자) 색과 테두리만 공통 Button 스타일 상수에서 가져옵니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ManualModal isOpen={isManualOpen} onClose={() => setIsManualOpen(false)} />
 * ```
 */
const ManualModal = ({ isOpen, onClose }: ManualModalProps) => {
  const t = useTranslations("ManualModal");
  const titleId = useId();
  const contentId = useId();

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      labelledBy={titleId}
      describedBy={contentId}
      roundedClassName="rounded-2xl"
      className="w-[390px] gap-10 px-7 py-16"
    >
      <div className="gap-10 flex-col-center">
        <Icon name="Book" size={78} />
        <div className="gap-3 text-center flex-col-center">
          <h2
            id={titleId}
            className="whitespace-pre-line text-h3-semibold text-layout-header-default"
          >
            {t("title")}
          </h2>
          <p
            id={contentId}
            className="whitespace-pre-line text-body2-medium text-layout-body-default"
          >
            {t("content")}
          </p>
        </div>
      </div>

      {/* TODO(수현): 매뉴얼 페이지를 FI-FE에서 옮기기 전까지 `/manual`은 없는 주소다. */}
      <div className="flex flex-col gap-2">
        <Button
          as={Link}
          href="/manual"
          ignoreBase
          className={cn(BASE_STYLES, VARIANT_STYLES.solid.normal, "h-12 w-full text-h3-semibold")}
        >
          {t("goManual")}
        </Button>
        <Button
          ignoreBase
          onClick={onClose}
          className={cn(
            BASE_STYLES,
            VARIANT_STYLES.inversed.base,
            "h-9 w-full text-body2-semibold"
          )}
        >
          {t("later")}
        </Button>
      </div>
    </ModalLayout>
  );
};

export default ManualModal;
