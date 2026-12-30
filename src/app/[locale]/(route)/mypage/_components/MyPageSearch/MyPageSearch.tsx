"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { InputSearch } from "@/components";

/**
 * 마이페이지 목록의 검색창입니다. 제목과 내용을 검색합니다.
 *
 * @remarks
 * - Enter를 누르면 앞뒤 공백을 뺀 검색어를 넘깁니다. 입력하는 동안에는 목록이 바뀌지 않습니다.
 * - 삭제 버튼을 누르거나 글자를 모두 지우면 Enter 없이 바로 빈 검색어를 넘겨 검색을 풉니다.
 *
 * @param onSearch - 적용할 검색어를 받습니다. 빈 문자열이면 검색을 푼 것입니다. 상태를 바꾸는 `useState` 함수처럼 바뀌지 않는 함수를 넘깁니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <MyPageSearch onSearch={setKeyword} />
 * ```
 */
const MyPageSearch = ({ onSearch }: { onSearch: (keyword: string) => void }) => {
  const t = useTranslations("MyPageSearch");
  const methods = useForm({ defaultValues: { mypageKeyword: "" } });
  const { subscribe } = methods;

  useEffect(
    () =>
      subscribe({
        name: "mypageKeyword",
        formState: { values: true },
        callback: ({ values }) => {
          if (!values.mypageKeyword) onSearch("");
        },
      }),
    [subscribe, onSearch]
  );

  return (
    <div role="search">
      <FormProvider {...methods}>
        <InputSearch
          name="mypageKeyword"
          mode="RHF"
          autoComplete="off"
          aria-label={t("label")}
          placeholder={t("placeholder")}
          onEnter={(value) => onSearch(value.trim())}
        />
      </FormProvider>
    </div>
  );
};

export default MyPageSearch;
