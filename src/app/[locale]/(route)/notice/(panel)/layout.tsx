import { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { MyPagePanelLayout } from "@/components";
import { NoticeSearchForm, NoticeSortFilter } from "../_components";

/**
 * 공지사항 목록의 배치입니다. 왼쪽 마이페이지 사이드 패널과 제목, 검색창, 정렬 칩을 그립니다.
 *
 * @remarks
 * - Figma에서 로딩, 0개, 오류 화면에도 제목과 검색창이 그대로 있어 레이아웃에 두고, `children` 자리만 상태에 따라 바뀌게 합니다.
 * - 상세 화면에는 패널이 없어 `(panel)` 밖(`notice/[id]`)에 둡니다.
 */
export default async function Layout({ children }: { children: ReactNode }) {
  const t = await getTranslations("NoticeLayout");

  return (
    <MyPagePanelLayout>
      <h1 className="text-h1-bold text-layout-header-default">{t("title")}</h1>
      <div className="mb-2 mt-[42px] flex flex-col gap-[18px]">
        <NoticeSearchForm />
        <NoticeSortFilter />
      </div>
      {children}
    </MyPagePanelLayout>
  );
}
