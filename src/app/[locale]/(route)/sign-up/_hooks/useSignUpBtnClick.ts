import { useFormContext } from "react-hook-form";

/**
 * 회원가입 입력칸 옆 버튼(인증번호 발송, 인증번호 확인, 닉네임 중복 확인)의 클릭 처리와 상태를 돌려줍니다.
 *
 * @remarks
 * - 아직 API가 없어 클릭하면 해당 입력칸 검사만 하고, 상태 값은 처음 상태(인증 전)로 고정됩니다.
 * - 반환 형태는 FI-FE의 `useSignUpBtnClick`과 같아, API를 연결할 때 `SignUpField`를 고치지 않아도 됩니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * const { handlerToClick, isEmailAuthDisabled, timer } = useSignUpBtnClick();
 * ```
 */
export const useSignUpBtnClick = () => {
  const { trigger } = useFormContext();

  // TODO(수현): 데이터 레이어를 가져올 때 FI-FE의 useSignUpBtnClick처럼 인증번호 발송·확인, 닉네임 중복 확인 API를 호출하고,
  // 성공하면 입력칸 잠금, 5분 타이머, 인증 완료 상태를 바꾸고 결과를 토스트로 알린다.
  const handlerToClick = async (name: string) => {
    await trigger(name);
  };

  return {
    handlerToClick,
    isEmailAuthDisabled: true,
    isEmailDisabled: false,
    isEmailAuthVerified: false,
    isNicknameVerified: false,
    isNicknameDisabled: false,
    EmailPending: false,
    EmailCodePending: false,
    timer: 0,
  };
};
