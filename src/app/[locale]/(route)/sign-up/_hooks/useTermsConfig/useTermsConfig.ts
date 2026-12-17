import { useTranslations } from "next-intl";
import { TERMS_CONFIG } from "../../_constants/TERMS_CONFIG";

export const useTermsConfig = () => {
  const t = useTranslations("TermsConfig");
  return TERMS_CONFIG.map((item) => ({ ...item, label: t(item.name) }));
};
