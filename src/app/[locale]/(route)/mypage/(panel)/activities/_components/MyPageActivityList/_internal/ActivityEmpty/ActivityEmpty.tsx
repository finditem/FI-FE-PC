import { useTranslations } from "next-intl";
import { Icon } from "@/components";

/**
 * 활동 내역이 없을 때의 안내입니다. Figma `22703:209376`을 따릅니다.
 *
 * @remarks
 * 그림이 가로로 길고 글자와의 간격도 24px로 달라 공통 `EmptyState` 대신 씁니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <ActivityEmpty />
 * ```
 */
const ActivityEmpty = () => {
  const t = useTranslations("MyPageActivityList");

  return (
    <div className="gap-6 py-[146px] text-center flex-col-center">
      {/* 리포의 그림을 시안 크기(가운데 원 64px)로 키우면 그림자가 뷰박스에서 잘리고 가운데 원이 2px 오른쪽에 놓인다.
          그림자가 밖으로 넘치게 두고 2px 왼쪽으로 옮긴다. */}
      <div className="h-16 flex-center">
        <Icon
          name="NoActivity"
          size={218}
          height={78}
          className="-translate-x-0.5 overflow-visible"
        />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-h2-bold text-labelsVibrant-primary">{t("emptyTitle")}</p>
        <p className="whitespace-pre-line text-body2-regular text-labelsVibrant-secondary">
          {t("emptyDescription")}
        </p>
      </div>
    </div>
  );
};

export default ActivityEmpty;
