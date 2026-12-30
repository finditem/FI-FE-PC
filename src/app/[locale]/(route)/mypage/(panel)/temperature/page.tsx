import { MOCK_MYPAGE_USER } from "@/mock/data";
import { TemperatureGuide, TemperatureSummaryCard } from "./_components";

export default function Page() {
  // TODO(지권): 찾길 온도 API(`useGetUsersMeTemperature`)를 옮길 때 mock 대신 응답으로 그린다.
  return (
    <div className="flex flex-col gap-12">
      <TemperatureSummaryCard temperature={MOCK_MYPAGE_USER.temperature} />
      <TemperatureGuide />
    </div>
  );
}
