import type { MyPageUser } from "../../_types/MyPageUser";
import MyPageIconNav from "./_internal/MyPageIconNav/MyPageIconNav";
import MyPageMenuSection from "./_internal/MyPageMenuSection/MyPageMenuSection";
import MyPageProfile from "./_internal/MyPageProfile/MyPageProfile";
import MyPageTemperatureCard from "./_internal/MyPageTemperatureCard/MyPageTemperatureCard";

/**
 * 마이페이지 왼쪽에 고정으로 보이는 440px 사이드 패널입니다. Figma `SidePanel`(22106:93255)을 따릅니다.
 *
 * @remarks
 * - 위에서부터 프로필 카드, 바로가기 세 칸, 찾길 온도 카드, 펼침 메뉴 순서입니다.
 * - 패널 높이는 옆 콘텐츠를 따라 늘어나고, 스크롤은 페이지 전체가 함께 움직입니다.
 * - 오른쪽 구분선 1px이 너비 안에 들어가므로 오른쪽 여백을 39px로 두어 안쪽 너비를 360px로 맞춥니다.
 *
 * @param user - 패널에 보여 줄 내 정보
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <MyPageSidePanel user={user} />
 * ```
 */
const MyPageSidePanel = ({ user }: { user: MyPageUser }) => (
  <aside className="w-[440px] shrink-0 border-r border-[#efefef] bg-white pb-11 pl-10 pr-[39px] pt-10">
    <div className="flex flex-col gap-4">
      <MyPageProfile
        nickname={user.nickname}
        email={user.email}
        profileImageUrl={user.profileImageUrl}
      />
      <MyPageIconNav />
      <MyPageTemperatureCard temperature={user.temperature} />
    </div>
    <MyPageMenuSection />
  </aside>
);

export default MyPageSidePanel;
