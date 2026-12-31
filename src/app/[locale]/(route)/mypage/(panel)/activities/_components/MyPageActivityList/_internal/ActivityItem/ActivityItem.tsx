import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { cn } from "@/utils";
import { ACTIVITY_STYLE } from "../../../../_constants/ACTIVITY_CONST";
import type { MyPageActivity } from "../../../../_types/MyPageActivity";

/**
 * 활동 한 개입니다. 왼쪽에 종류별 동그라미 아이콘, 오른쪽에 시각과 활동 제목, 대상을 그립니다.
 *
 * @remarks
 * - 같은 묶음의 다음 활동까지 세로선으로 잇고, 마지막 활동에는 선을 그리지 않습니다. 그래서 `ol`의 자식으로 둡니다.
 * - 시안과 FI-FE 모두 활동을 눌러 이동하는 동작이 없습니다.
 *
 * @param activity - 보여 줄 활동
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <ol>
 *   {activities.map((activity) => (
 *     <ActivityItem key={activity.activityId} activity={activity} />
 *   ))}
 * </ol>
 * ```
 */
const ActivityItem = ({ activity }: { activity: MyPageActivity }) => {
  const t = useTranslations("MyPageActivityList");
  const { type, createdAt, content } = activity;
  const { icon, background } = ACTIVITY_STYLE[type];

  return (
    <li className="group relative flex gap-2.5 pb-[18px]">
      <span
        aria-hidden
        className="absolute bottom-0 left-[18px] top-9 w-px bg-flatGray-100 group-last:hidden"
      />
      <span className={cn("size-9 shrink-0 rounded-full flex-center", background)}>
        <Icon name={icon} size={18} />
      </span>

      <div className="min-w-0 flex-1 px-5 py-0.5">
        <time
          dateTime={createdAt}
          className="block text-body2-regular leading-5 text-layout-body-default"
        >
          {createdAt.slice(11, 16)}
        </time>
        <p className="mt-1.5 text-body1-semibold text-neutral-normal-default">
          {t(`activity.${type}`)}
        </p>
        {content && (
          <p className="mt-0.5 truncate text-body2-regular leading-5 text-neutral-normal-default">
            {content}
          </p>
        )}
      </div>
    </li>
  );
};

export default ActivityItem;
