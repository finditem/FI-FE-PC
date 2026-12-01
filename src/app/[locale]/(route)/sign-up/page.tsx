"use client";
"use no memo";

import { Suspense } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { FormType } from "./_types/FormType";
import { SignUpContainer } from "./_components";

const Page = () => {
  const methods = useForm<FormType>({
    mode: "onChange",
    reValidateMode: "onChange",
    shouldUnregister: false, // 입력 값 유지
  });

  return (
    // 루트 레이아웃이 이미 <main>으로 감싸므로 여기서는 <div>로 둔다.
    <div className="flex min-h-screen w-full flex-col">
      <Suspense fallback="">
        <FormProvider {...methods}>
          <SignUpContainer />
        </FormProvider>
      </Suspense>
    </div>
  );
};

export default Page;
