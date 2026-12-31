import { MOCK_MYPAGE_ACCOUNT } from "@/mock/data";
import { DeleteAccountContainer } from "./_components";

export default function Page() {
  // TODO(지권): 내 정보 API(`useGetUsersMe`)를 옮길 때 응답의 `socialUser`를 넘긴다.
  return <DeleteAccountContainer isSocialUser={MOCK_MYPAGE_ACCOUNT.isSocialUser} />;
}
