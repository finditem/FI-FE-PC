import { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { cn } from "@/utils";

// 아이콘 SVG는 그림자까지 담아 Figma 아이콘 틀(70px)보다 크다. 틀은 70px로 두고 SVG를 옮겨 그림자만 틀 밖으로 나오게 한다.
const VARIANTS = {
  empty: {
    padding: "pt-[114px]",
    icon: { name: "NoInquiries", width: 86, height: 80, className: "-left-[13px] -top-px" },
  },
  error: {
    padding: "pt-[88px]",
    icon: { name: "NoReports", width: 70, height: 80, className: "left-0 top-0" },
  },
} as const;

interface NoticeStateMessageProps {
  /** `empty`는 공지사항이 없을 때, `error`는 불러오지 못했을 때의 안내입니다. */
  variant: keyof typeof VARIANTS;
  /** 설명 아래에 세로로 놓을 버튼 */
  children?: ReactNode;
}

/**
 * 공지사항 목록 자리에 보여 주는 안내입니다. Figma 공지사항 0개(21999:76194)와 오류(21999:76531)를 따릅니다.
 *
 * @remarks
 * - 공통 `EmptyState`와 아이콘 크기, 위 여백, 간격이 달라 따로 둡니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <NoticeStateMessage variant="empty" />
 * ```
 */
const NoticeStateMessage = ({ variant, children }: NoticeStateMessageProps) => {
  const t = useTranslations("NoticeStateMessage");
  const { padding, icon } = VARIANTS[variant];

  return (
    <div className={cn("flex flex-col items-center text-center", padding)}>
      <div className="relative size-[70px]">
        <Icon {...icon} className={cn("absolute max-w-none", icon.className)} />
      </div>
      <p className="mt-5 text-h2-bold text-layout-header-default">{t(`${variant}Title`)}</p>
      <p className="mt-5 whitespace-pre-line text-body2-regular leading-5 text-layout-body-default">
        {t(`${variant}Description`)}
      </p>
      {children && <div className="mt-6 flex flex-col items-center gap-3">{children}</div>}
    </div>
  );
};

export default NoticeStateMessage;
