import type { KeyboardEvent, RefObject } from "react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { Icon, InputSearch } from "@/components";
import { MOCK_WRITE_LOCATION_RESULTS } from "@/mock/data";

interface LocationSearchPanelProps {
  /** 창 바깥 클릭을 가려내는 데 쓰는 창 루트 ref */
  panelRef: RefObject<HTMLDivElement | null>;
  /** 검색 결과를 고르면 시·구와 동/도로명을 이은 주소를 넘깁니다. */
  onSelect: (address: string) => void;
  /** 닫기 버튼을 누르면 호출합니다. */
  onClose: () => void;
}

/**
 * 위치 등록칸 아래에 여는 위치 등록 창입니다. Figma `글쓰기_위치등록창`과 `글쓰기_위치등록창_검색 결과`를 따릅니다.
 *
 * @remarks
 * - Figma `FNC-022_게시글_작성_위치_PC`처럼 등록칸 아래 자리를 차지해 열리므로, 작성 완료 버튼이 창 높이만큼 내려가 창과 버튼 사이 간격이 유지됩니다.
 * - 검색어가 없으면 검색 안내(`Default`), 검색어에 맞는 주소가 없으면 결과 없음 안내(`Focused`), 있으면 결과 목록(`Focused (Typing)`)을 보여 줍니다.
 * - 결과는 시·구를 회색, 동/도로명을 초록으로 그리고, 호버하거나 누르면 회색 배경을 깝니다.
 * - 검색어는 창 안의 별도 폼에 두어 글쓰기 폼 값에 섞이지 않고, 창을 닫으면 함께 비워집니다.
 * - 글쓰기 `<form>` 안에 있으므로 검색칸에서 Enter를 눌러도 글쓰기 폼이 제출되지 않게 막습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * {isOpen && <LocationSearchPanel panelRef={panelRef} onSelect={selectAddress} onClose={close} />}
 * ```
 */
const LocationSearchPanel = ({ panelRef, onSelect, onClose }: LocationSearchPanelProps) => {
  const t = useTranslations("WriteForm");
  const methods = useForm({ defaultValues: { locationKeyword: "" }, mode: "onChange" });
  const keyword = useWatch({ control: methods.control, name: "locationKeyword" }).trim();

  // TODO(수현): 위치 검색 API(VWorld)를 옮길 때 mock 대신 검색 결과를 보여 준다.
  const results = keyword
    ? MOCK_WRITE_LOCATION_RESULTS.filter(({ region, place }) =>
        `${region} ${place}`.includes(keyword)
      )
    : [];

  const preventSubmitOnEnter = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter") event.preventDefault();
  };

  return (
    <div
      ref={panelRef}
      id="write-location-panel"
      role="dialog"
      aria-labelledby="write-location-panel-title"
      className="mt-2.5 flex flex-col gap-[18px] rounded-[10px] p-8 shadow-[0_4px_12px_rgba(0,0,0,0.12)] bg-fill-neutral-normal-default"
    >
      <div className="flex items-center justify-between px-1">
        <p
          id="write-location-panel-title"
          className="text-[20px] font-bold leading-[22px] tracking-[-0.05em] text-layout-header-default"
        >
          {t("locationPanelTitle")}
        </p>
        <button type="button" aria-label={t("locationPanelClose")} onClick={onClose}>
          <Icon name="X01" size={20} className="text-neutral-normal-default" />
        </button>
      </div>

      <div onKeyDown={preventSubmitOnEnter}>
        <FormProvider {...methods}>
          <InputSearch
            name="locationKeyword"
            mode="RHF"
            shape="pill"
            autoComplete="off"
            autoFocus
            aria-label={t("locationSearchLabel")}
            placeholder={t("locationSearchPlaceholder")}
          />
        </FormProvider>
      </div>

      {results.length > 0 ? (
        <ul aria-label={t("locationResultsLabel")}>
          {results.map(({ region, place }) => (
            <li key={`${region} ${place}`}>
              <button
                type="button"
                onClick={() => onSelect(`${region} ${place}`)}
                className="h-[60px] w-full px-2.5 text-left text-body1-medium text-neutral-normal-default hover:bg-fill-neutral-subtle-hover focus-visible:bg-fill-neutral-subtle-focused active:bg-fill-neutral-subtle-default"
              >
                {region} <span className="text-brand-normal-default">{place}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div aria-live="polite" className={keyword ? "px-2 py-5" : "px-1 py-2.5"}>
          {keyword && (
            <p className="text-body1-semibold text-layout-header-default">
              {t("locationSearchEmpty")}
            </p>
          )}
          <p className="text-body1-semibold text-brand-normal-default">
            {t("locationSearchGuide")}
          </p>
          <p className="mt-2 text-body2-medium text-layout-body-default">
            {t("locationSearchExample")}
          </p>
        </div>
      )}
    </div>
  );
};

export default LocationSearchPanel;
