import { useFormContext } from "react-hook-form";

export const useFormInput = () => {
  const { setValue, clearErrors, setFocus } = useFormContext();

  // 값 삭제. 삭제 버튼을 누른 뒤에도 바로 다시 입력할 수 있게 입력칸에 포커스를 돌려준다.
  const onDelete = (name: string) => {
    setValue(name, "", {
      shouldValidate: false,
      shouldDirty: false,
      shouldTouch: false,
    });
    clearErrors(name);
    setFocus(name);
  };

  return {
    onDelete,
  };
};
