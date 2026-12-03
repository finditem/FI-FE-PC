import { ButtonHTMLAttributes } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import Icon from "@/components/common/Icon/Icon";

interface DeleteButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  value?: string;
  className?: string;
  onDelete?: () => void;
}

const DeleteButton = ({ value = "", className, onDelete, ...props }: DeleteButtonProps) => {
  const t = useTranslations("DeleteButton");
  const hasValue = !!value.trim();
  if (!hasValue) return null;

  return (
    <button
      type="button"
      tabIndex={-1}
      aria-label={t("ariaLabel")}
      onClick={onDelete}
      className={cn("absolute right-2 size-6 outline-none flex-center", className)}
      {...props}
    >
      <Icon name="XCircleFilled" size={20} />
    </button>
  );
};

export default DeleteButton;
