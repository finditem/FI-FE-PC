import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/utils";
import { LOST_FIND_ACTIONS } from "../../_constants/HOME_CONST";

/**
 * 메인홈 왼쪽 패널 맨 위의 분실했어요, 발견했어요 카드입니다. 누르면 해당 글쓰기 화면으로 이동합니다.
 *
 * @remarks
 * - Figma 제목 글꼴(NanumSquare Neo ExtraBold)은 프로젝트에 없어 같은 크기의 Pretendard Bold로 그립니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <LostFindActions />
 * ```
 */
const LostFindActions = () => {
  const t = useTranslations("LostFindActions");

  return (
    <div className="flex w-full gap-7">
      {/* TODO(수현): 글쓰기 화면을 옮길 때 발견했어요는 FI-FE처럼 경찰청 우선 신고 안내(FindWarningModal)를 거치게 한다. */}
      {LOST_FIND_ACTIONS.map(({ type, href, image, cardClassName, subtitleClassName }) => (
        <Link
          key={type}
          href={href}
          aria-label={t(`${type}AriaLabel`)}
          className={cn(
            "flex h-[182px] flex-1 flex-col overflow-hidden rounded-2xl px-5 pb-4 pt-5",
            cardClassName
          )}
        >
          <span className="-mb-[42px] flex flex-col gap-3">
            <span className="text-h1-bold leading-[1.5] tracking-[-0.6px] text-labelsVibrant-primary">
              {t(`${type}Title`)}
            </span>
            <span className={cn("whitespace-pre-line text-body2-regular", subtitleClassName)}>
              {t(`${type}Subtitle`)}
            </span>
          </span>
          <span className="size-[100px] self-end rounded-full bg-[linear-gradient(91.08deg,#ffffff_0%,rgba(255,255,255,0.3)_57.21%,#ffffff_100%)] flex-center">
            <Image src={image.src} alt="" width={image.width} height={image.height} />
          </span>
        </Link>
      ))}
    </div>
  );
};

export default LostFindActions;
