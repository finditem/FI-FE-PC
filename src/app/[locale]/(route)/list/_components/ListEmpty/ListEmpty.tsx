import Image from "next/image";
import { useTranslations } from "next-intl";
import { Icon } from "@/components";

/**
 * 게시글 목록에 보여 줄 게시글이 없을 때의 안내입니다.
 *
 * @remarks
 * - `noPosts`는 게시글이 하나도 없을 때로, 높이 400px 영역 가운데에 캐릭터 이미지와 "아직 게시글이 없어요." 두 줄 문구를 그립니다.
 * - `noResult`는 검색 결과가 없을 때로, 높이 600px 영역 가운데에 아이콘, "검색 결과가 없습니다.", 다시 확인을 권하는 문구를 그립니다.
 * - `noResult` 아이콘 SVG는 그림자까지 담아 80px이고, Figma 아이콘 틀은 70px입니다. 틀은 70px로 두고 SVG를 왼쪽으로 8px 옮겨 그림자만 틀 밖으로 나오게 합니다.
 * - 캐릭터 이미지는 Figma에서 PNG 2배로 내보낸 뒤 무손실 WebP로 바꾼 파일입니다.
 *
 * @param variant - 보여 줄 안내 종류
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ListEmpty variant="noPosts" />
 * <ListEmpty variant="noResult" />
 * ```
 */
const ListEmpty = ({ variant }: { variant: "noPosts" | "noResult" }) => {
  const t = useTranslations("ListEmpty");

  if (variant === "noPosts") {
    return (
      <div className="mt-8 h-[400px] flex-col-center">
        <Image src="/list/empty-no-posts.webp" alt="" width={142} height={142} />
        <p className="mt-5 whitespace-pre-line text-center text-h3-medium text-layout-header-default">
          {t("noPostsTitle")}
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 h-[600px] flex-col-center">
      <div className="relative size-[70px]">
        <Icon name="EmptyPostSearch" size={80} className="absolute -left-2 top-0 max-w-none" />
      </div>
      <p className="mt-2 text-h1-bold text-layout-header-default">{t("noResultTitle")}</p>
      <p className="mt-4 text-body2-regular text-layout-body-default">{t("noResultDescription")}</p>
    </div>
  );
};

export default ListEmpty;
