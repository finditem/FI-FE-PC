import { MAX_TEMPERATURE } from "@/constants/MAX_TEMPERATURE";
import { FIRST_TEMPERATURE } from "../../_constants/TEMPERATURE";

type TemperatureTier = "low" | "first" | "rising" | "good" | "trusted" | "max";

/**
 * 찾길 온도를 안내 문구를 고르는 구간 키로 바꿉니다. 구간 경계는 FI-FE `getTemperatureTier`와 같습니다.
 *
 * @remarks
 * 온도는 소수 첫째 자리까지 내려온다고 가정합니다.
 *
 * @param temperature - 찾길 온도 (0~99)
 *
 * @returns 번역 키로 쓰는 구간 이름
 *
 * @author jikwon
 *
 * @example
 * ```ts
 * getTemperatureTier(36.5); // "first"
 * getTemperatureTier(84); // "trusted"
 * ```
 */
export const getTemperatureTier = (temperature: number): TemperatureTier => {
  if (temperature < FIRST_TEMPERATURE) return "low";
  if (temperature === FIRST_TEMPERATURE) return "first";
  if (temperature <= 50) return "rising";
  if (temperature < 70) return "good";
  if (temperature < MAX_TEMPERATURE) return "trusted";
  return "max";
};
