import { useTranslations } from "next-intl";
import { Icon } from "@/components";

/**
 * 게시글 목록에 보여 줄 게시글이 없을 때의 안내입니다. 아이콘, "검색 결과가 없습니다.", 다시 확인을 권하는 문구를 가운데에 둡니다.
 *
 * @remarks
 * - Figma처럼 높이 600px 영역의 가운데에 그립니다.
 * - 아이콘 SVG는 그림자까지 담아 80px이고, Figma 아이콘 틀은 70px입니다. 틀은 70px로 두고 SVG를 왼쪽으로 8px 옮겨 그림자만 틀 밖으로 나오게 합니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ListEmpty />
 * ```
 */
const ListEmpty = () => {
  const t = useTranslations("ListEmpty");

  return (
    <div className="mt-8 h-[600px] flex-col-center">
      <div className="relative size-[70px]">
        <Icon name="EmptyPostSearch" size={80} className="absolute -left-2 top-0 max-w-none" />
      </div>
      <p className="mt-2 text-h1-bold text-layout-header-default">{t("title")}</p>
      <p className="mt-4 text-body2-regular text-layout-body-default">{t("description")}</p>
    </div>
  );
};

export default ListEmpty;
