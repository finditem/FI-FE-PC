"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { InputSearch } from "@/components";
import { useRouter } from "@/i18n/navigation";
import buildNoticeHref from "../../_utils/buildNoticeHref/buildNoticeHref";
import parseNoticeQuery from "../../_utils/parseNoticeQuery/parseNoticeQuery";

/**
 * 공지사항 제목과 내용을 찾는 검색창입니다. 엔터를 누르면 `?keyword`를 바꿉니다.
 *
 * @remarks
 * - 입력값은 주소의 검색어를 따라가므로 뒤로 가기로 돌아와도 검색창과 목록이 어긋나지 않습니다.
 * - 고른 정렬은 그대로 둡니다. 입력을 지우고 엔터를 누르면 전체 목록으로 돌아갑니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <NoticeSearchForm />
 * ```
 */
const NoticeSearchForm = () => {
  const t = useTranslations("NoticeSearchForm");
  const router = useRouter();
  const query = parseNoticeQuery(useSearchParams());
  const methods = useForm({ values: { noticeSearch: query.keyword } });

  const search = methods.handleSubmit(({ noticeSearch }) =>
    router.push(buildNoticeHref({ ...query, keyword: noticeSearch.trim() }))
  );

  return (
    <FormProvider {...methods}>
      <form role="search" onSubmit={search}>
        <InputSearch
          name="noticeSearch"
          mode="RHF"
          aria-label={t("label")}
          placeholder={t("placeholder")}
        />
      </form>
    </FormProvider>
  );
};

export default NoticeSearchForm;
