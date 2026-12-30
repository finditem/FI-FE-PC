import { useState } from "react";
import { useTranslations } from "next-intl";
import { useToast } from "@/context/ToastContext";
import { MOCK_NICKNAME_CHECK } from "@/mock/data";

type NicknameError = "length" | "spaces" | "invalidChars" | "invalidWord" | "duplicate";

// TODO(지권): 닉네임 중복 확인 API(FI-FE `useApiCheckNickname`)를 옮길 때 금칙어와 중복은 서버 응답 코드로 판단한다.
const getNicknameError = (nickname: string): NicknameError | null => {
  if (/\s/.test(nickname)) return "spaces";
  if (nickname.length < 2) return "length";
  if (!/^[a-zA-Z0-9가-힣]+$/.test(nickname)) return "invalidChars";
  if (MOCK_NICKNAME_CHECK.invalid.includes(nickname)) return "invalidWord";
  if (MOCK_NICKNAME_CHECK.duplicated.includes(nickname)) return "duplicate";
  return null;
};

/**
 * 닉네임 중복 확인 버튼의 동작과 확인 결과를 관리하는 훅입니다. FI-FE `useNicknameCheck`의 규칙과 문구를 따릅니다.
 *
 * @remarks
 * - 결과는 토스트로 알리고, 쓸 수 없는 닉네임이면 `onError`로 입력칸 아래에 보여 줄 문구를 넘깁니다.
 * - 확인을 마친 닉네임을 기억해 두고 지금 입력값과 비교하므로, 닉네임을 고치면 확인 전 상태로 돌아갑니다.
 * - FI-FE는 확인을 마치면 입력칸을 잠그지만, PC 시안은 계속 고칠 수 있게 그려져 있어 잠그지 않습니다.
 *
 * @param nickname - 지금 입력한 닉네임
 * @param onError - 쓸 수 없는 닉네임일 때 번역된 오류 문구를 받는 함수
 *
 * @returns 중복 확인 상태와 핸들러
 * - `checkNickname`: 중복 확인 버튼을 눌렀을 때 실행할 함수
 * - `isNicknameVerified`: 지금 입력한 닉네임이 중복 확인을 통과했는지 여부
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * const { checkNickname, isNicknameVerified } = useNicknameCheck(nickname, (message) =>
 *   setError("nickname", { message })
 * );
 * ```
 */
export const useNicknameCheck = (nickname: string, onError: (message: string) => void) => {
  const t = useTranslations("MyPageProfileForm");
  const { addToast } = useToast();
  const [verifiedNickname, setVerifiedNickname] = useState<string | null>(null);

  const checkNickname = () => {
    const error = getNicknameError(nickname);

    if (error) {
      onError(t(`${error}Message`));
      addToast(t(`${error}Toast`), "warning");
      return;
    }

    setVerifiedNickname(nickname);
    addToast(t("nicknameAvailable"), "success");
  };

  return { checkNickname, isNicknameVerified: verifiedNickname === nickname };
};
