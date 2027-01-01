import { useTranslations } from "next-intl";
import { Button, Icon } from "@/components/common";
import { cn } from "@/utils";
import { SKELETON_LIGHT } from "../../SKELETON_STYLE";

const BAR = cn(SKELETON_LIGHT, "h-3 rounded-2xl");
const DOT = cn(SKELETON_LIGHT, "size-4 shrink-0 rounded-full");

// 아이콘 자리(16px 원)와 글줄을 4px 간격으로 붙인 한 묶음이다.
const IconBar = ({ width }: { width: string }) => (
  <span className="flex items-center gap-1">
    <span className={DOT} />
    <span className={cn(BAR, width)} />
  </span>
);

/**
 * 게시글 상세 위쪽(사진과 게시글 정보)의 로딩 스켈레톤입니다. Figma `FNC-029_게시글_상세조회 로딩_PC`의 `Post Detail Section`을 따릅니다.
 *
 * @remarks
 * - 사진 칸 가운데에 로딩 아이콘을, 아래에 사진 위치 점 다섯 개를 그립니다.
 * - 게시글 정보는 칩, 제목, 작성자, 본문, 등록 정보, 위치 미리 보기, 분실 장소 자리를 시안 좌표대로 그리고, 채팅하러 가기 버튼은 그대로 보여 줍니다.
 * - 시안대로 구역 높이를 625px로 둡니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostDetailSkeleton />
 * ```
 */
const PostDetailSkeleton = () => {
  const t = useTranslations("PostInformation");

  return (
    <section className="flex h-[625px] justify-between">
      <div
        className={cn(
          SKELETON_LIGHT,
          "relative h-[541px] w-[525px] shrink-0 rounded-lg flex-center"
        )}
      >
        <Icon name="LoadingSkeleton" size={40} className="animate-spin" />
        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <span
              key={index}
              className={cn("size-2 rounded-full bg-flatGray-800", index !== 0 && "opacity-50")}
            />
          ))}
        </div>
      </div>

      <div className="flex w-[560px] flex-col">
        <div className="flex gap-2">
          <span className={cn(SKELETON_LIGHT, "h-6 w-14 rounded-2xl")} />
          <span className={cn(SKELETON_LIGHT, "h-6 w-14 rounded-2xl")} />
        </div>
        <span className={cn(BAR, "mt-[13px] w-[180px]")} />

        <div className="mt-3.5 flex gap-3.5">
          <span className={cn(SKELETON_LIGHT, "size-10 rounded-full")} />
          <div className="flex flex-col gap-1.5 pt-[5px]">
            <span className={cn(BAR, "w-[166px]")} />
            <span className={cn(BAR, "w-[294px]")} />
          </div>
        </div>

        <span className={cn(BAR, "mt-[17px] w-[559px]")} />
        <span className={cn(BAR, "mt-2 w-[180px]")} />

        <div className="mt-[18px] flex gap-5">
          <IconBar width="w-[70px]" />
          <IconBar width="w-[70px]" />
        </div>

        <span className={cn(SKELETON_LIGHT, "mt-8 h-[225px] w-[559px] rounded-md")} />
        <div className="mt-[19px]">
          <IconBar width="w-[120px]" />
        </div>

        {/* 시안에서 로딩 중에도 버튼이 진한 초록색이라 비활성화 색을 쓰지 않는다. */}
        <Button size="big" className="mt-[31px] w-full">
          {t("startChat")}
        </Button>
      </div>
    </section>
  );
};

export default PostDetailSkeleton;
