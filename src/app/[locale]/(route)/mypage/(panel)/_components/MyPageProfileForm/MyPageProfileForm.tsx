"use client";
"use no memo";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { Button, InputText } from "@/components";
import type { MyPageUser } from "@/components";
import { useToast } from "@/context/ToastContext";
import { useObjectURLs } from "@/hooks";
import { useNicknameCheck } from "../../_hooks/useNicknameCheck/useNicknameCheck";
import ProfileImageField from "./_internal/ProfileImageField/ProfileImageField";

const NICKNAME_MAX_LENGTH = 10;

/**
 * 프로필 사진과 닉네임을 바꾸는 폼입니다. Figma `FNC-048_마이페이지_홈_PC`(21285:157729)를 따릅니다.
 *
 * @remarks
 * - 설정 완료 버튼은 FI-FE처럼 바꾼 내용이 있을 때만 누를 수 있습니다. 닉네임을 고쳤으면 중복 확인까지 마쳐야 합니다.
 * - 중복 확인을 통과하면 시안대로 입력 규칙 문구를 초록색으로 바꾸고, 결과는 토스트로 알립니다.
 * - 저장 API가 아직 없어 화면 안에서만 바뀌며, 사이드 패널의 닉네임과 사진은 그대로입니다.
 *
 * @author jikwon
 */

/** 각 필드의 설명은 `MyPageUser`에 있습니다. */
type MyPageProfileFormProps = Pick<MyPageUser, "nickname" | "profileImageUrl">;

/**
 * @example
 * ```tsx
 * <MyPageProfileForm nickname="우주강아지" profileImageUrl={null} />
 * ```
 */
const MyPageProfileForm = ({
  nickname: initialNickname,
  profileImageUrl,
}: MyPageProfileFormProps) => {
  const t = useTranslations("MyPageProfileForm");
  const { addToast } = useToast();
  const methods = useForm({ mode: "onChange", defaultValues: { nickname: initialNickname } });
  const nickname = methods.watch("nickname");

  const [savedNickname, setSavedNickname] = useState(initialNickname);
  const [savedImageUrl, setSavedImageUrl] = useState(profileImageUrl);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [isImageChanged, setIsImageChanged] = useState(false);
  const [previewUrl] = useObjectURLs(imageFiles);

  const { checkNickname, isNicknameVerified } = useNicknameCheck(nickname, (message) =>
    methods.setError("nickname", { message })
  );

  const canSubmit = nickname === savedNickname ? isImageChanged : isNicknameVerified;

  const selectImage = (file: File) => {
    setImageFiles([file]);
    setIsImageChanged(true);
  };

  const deleteImage = () => {
    setImageFiles([]);
    setSavedImageUrl(null);
    setIsImageChanged(true);
  };

  // TODO(지권): 프로필 수정 API(FI-FE `usePatchProfile`)를 옮길 때 닉네임과 사진을 보내고, 응답으로 사이드 패널도 갱신한다.
  const submitProfile = methods.handleSubmit(() => {
    setSavedNickname(nickname);
    setIsImageChanged(false);
    addToast(t("updateSuccess"), "success");
  });

  return (
    <FormProvider {...methods}>
      <form
        noValidate
        onSubmit={submitProfile}
        className="flex w-full max-w-[550px] flex-col gap-[30px]"
      >
        <ProfileImageField
          imageUrl={previewUrl ?? savedImageUrl}
          onSelect={selectImage}
          onDelete={deleteImage}
        />
        <InputText
          label={t("nickname")}
          inputOption={{
            name: "nickname",
            autoComplete: "off",
            maxLength: NICKNAME_MAX_LENGTH,
            validation: {
              required: t("requiredMessage"),
              maxLength: NICKNAME_MAX_LENGTH,
              pattern: { value: /^\S+$/, message: t("spacesMessage") },
            },
          }}
          btnOption={{ btnLabel: t("checkDuplicate"), btnOnClick: checkNickname }}
          caption={{
            rule: t("nicknameRule"),
            isSuccess: isNicknameVerified,
            successMessage: t("nicknameRule"),
          }}
        />
        <Button type="submit" size="big" disabled={!canSubmit}>
          {t("submit")}
        </Button>
      </form>
    </FormProvider>
  );
};

export default MyPageProfileForm;
