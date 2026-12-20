import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components";
import { cn } from "@/utils";
import { LOST_FIND_ACTIONS } from "../../../../_constants/HOME_CONST";

// Figma 분실물 0개 시안의 버튼 일러스트 크기. 메인홈 상단 카드보다 조금 작다.
const IMAGE_SIZE = {
  lost: { width: 68, height: 63 },
  found: { width: 70, height: 52 },
} as const;

/**
 * 위치 검색 결과에 게시글이 없을 때 목록 자리에 보여 주는 안내입니다. Figma `FNC-003-4_홈_위치검색_분실물 0개_PC`를 따릅니다.
 *
 * @remarks
 * - 느낌표 아이콘, 안내 제목과 설명 아래에 분실한 물건, 발견한 물건 등록하기 버튼을 둡니다. 버튼은 메인홈 분실했어요·발견했어요 카드와 같은 글쓰기 화면으로 이동합니다.
 * - 버튼 배경 그라데이션은 메인홈 카드(`LOST_FIND_ACTIONS`)와 같은 값을 씁니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * {posts.length === 0 && <SearchEmpty />}
 * ```
 */
const SearchEmpty = () => {
  const t = useTranslations("PostFeedPanel.searchEmpty");

  return (
    <div className="mx-auto flex w-[350px] flex-col gap-12 pt-[100px]">
      <div className="flex flex-col items-center gap-5 text-center">
        <span className="size-[54px] rounded-full border border-white/30 bg-flatGreen-200 flex-center">
          <Icon name="MainSearchWarning" width={38} height={36} />
        </span>
        <div className="flex flex-col gap-2">
          <p className="text-h2-bold text-layout-header-default">{t("guideTitle")}</p>
          <p className="text-body2-regular text-layout-body-default">{t("guideDescription")}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {/* TODO(수현): 글쓰기 화면을 옮길 때 발견한 물건 등록은 FI-FE처럼 경찰청 우선 신고 안내(FindWarningModal)를 거치게 한다. */}
        {LOST_FIND_ACTIONS.map(({ type, href, image, cardClassName }) => (
          <Link
            key={type}
            href={href}
            className={cn(
              "flex h-[78px] items-center justify-between rounded-2xl pl-6 pr-6",
              cardClassName
            )}
          >
            <span className="text-h2-bold text-layout-header-default">{t(type)}</span>
            <Image src={image.src} alt="" {...IMAGE_SIZE[type]} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SearchEmpty;
