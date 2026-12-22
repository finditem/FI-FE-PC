import { ReactNode } from "react";

interface WriteFieldProps {
  /** 입력칸 위에 보여 줄 라벨 */
  label: string;
  /** 라벨 요소의 id. 입력칸이 `aria-labelledby`나 `htmlFor`로 이 라벨을 가리킵니다. */
  labelId: string;
  /** 라벨이 가리킬 input·textarea의 id. 버튼처럼 `label`로 묶을 수 없는 칸이면 비워 둡니다. */
  htmlFor?: string;
  /** 라벨 아래 입력칸 */
  children: ReactNode;
}

/**
 * 글쓰기 폼 한 항목의 라벨과 필수 별표, 입력칸을 묶습니다. Figma 글쓰기 입력칸 컴포넌트의 `Label` 영역을 따릅니다.
 *
 * @remarks
 * - 글쓰기 항목은 모두 필수라 라벨 뒤에 초록 별표를 항상 붙입니다.
 * - `htmlFor`가 있으면 `label`, 없으면 `span`으로 그립니다. 버튼으로 여는 칸은 `labelId`를 `aria-labelledby`로 연결합니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <WriteField label={t("titleLabel")} labelId="write-title-label" htmlFor="write-title">
 *   <input id="write-title" />
 * </WriteField>
 * ```
 */
const WriteField = ({ label, labelId, htmlFor, children }: WriteFieldProps) => {
  const LabelTag = htmlFor ? "label" : "span";

  return (
    <div className="flex flex-col gap-3.5">
      <LabelTag
        id={labelId}
        htmlFor={htmlFor}
        className="flex items-center px-1 text-h3-medium text-layout-header-default"
      >
        {label}
        <span aria-hidden="true" className="text-body2-medium text-system-success">
          *
        </span>
      </LabelTag>
      {children}
    </div>
  );
};

export default WriteField;
