"use client";

import { useFormContext } from "react-hook-form";
import { useSignUpFlow } from "../../_hooks/useSignUpFlow";
import SignUpField from "../SignUpField/SignUpField";
import TermsAgreement from "../TermsAgreement/TermsAgreement";
import TermsModal from "../TermsModal/TermsModal";

const SignUpContainer = () => {
  // TODO(수현): 데이터 레이어를 가져올 때 FI-FE의 useSignUpSubmit으로 회원가입 API를 호출하고, 성공하면 완료 토스트와 함께 이동한다.
  const { step, onNext, onPrev, openTermDetail, onAgreeTerm, completeTerms, termName } =
    useSignUpFlow({ onSubmit: () => {} });

  const { setValue } = useFormContext();

  return (
    <form className="flex w-full flex-1 flex-col">
      {step === "1" && <SignUpField onNext={() => onNext(2)} />}
      {step === "2" && (
        <TermsAgreement onPrev={onPrev} onOpenDetail={openTermDetail} onComplete={completeTerms} />
      )}
      {/* PC는 약관 상세를 약관 동의 화면 위에 모달로 띄운다. */}
      {step === "2" && termName && (
        <TermsModal
          termName={termName}
          onAgree={() => {
            setValue(termName, true, { shouldDirty: true, shouldValidate: true });
            onAgreeTerm(2);
          }}
          onClose={() => onAgreeTerm(2)}
        />
      )}
    </form>
  );
};

export default SignUpContainer;
