import type { MyPageUser } from "./MyPageSidePanelTypes";
import MyPageIconNav from "./_internal/MyPageIconNav/MyPageIconNav";
import MyPageMenuSection from "./_internal/MyPageMenuSection/MyPageMenuSection";
import MyPageProfile from "./_internal/MyPageProfile/MyPageProfile";
import MyPageTemperatureCard from "./_internal/MyPageTemperatureCard/MyPageTemperatureCard";

/**
 * 마이페이지 왼쪽에 고정으로 보이는 440px 사이드 패널입니다. Figma `SidePanel`(22106:93255)을 따릅니다.
 *
 * @remarks
 * - 위에서부터 프로필 카드, 바로가기 세 칸, 찾길 온도 카드, 펼침 메뉴 순서입니다.
 * - 높이는 부모를 따르고, 옆 콘텐츠를 스크롤해도 움직이지 않습니다. 메뉴를 펼쳐 창보다 길어졌을 때만 패널 안에서 스크롤합니다.
 * - 오른쪽 여백은 스크롤바 자리 14px, 구분선 1px, 나머지 25px로 나뉘어 안쪽 너비가 360px입니다. 메뉴를 펼쳐도 너비가 바뀌지 않게 스크롤바 자리를 항상 비워 둡니다.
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
  <aside className="relative w-[440px] shrink-0 overflow-y-scroll border-r border-[#efefef] bg-white pb-11 pl-10 pr-[25px] pt-10 pc-scrollbar">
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
