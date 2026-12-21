import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/utils";

interface PlacePinProps {
  /** 장소 이름. 핀의 `aria-label`에 넣습니다. */
  name: string;
  /** 핀 안에 원형으로 보여 줄 장소 사진. 비어 있으면 회색 원을 그립니다. */
  thumbnailUrl: string;
  /** 지도 영역 왼쪽 위에서 핀 끝까지의 가로 거리(px) */
  x: number;
  /** 지도 영역 왼쪽 위에서 핀 끝까지의 세로 거리(px) */
  y: number;
  /** 누르면 이동할 주소. 장소를 고르거나 고른 장소를 해제하는 쿼리를 담습니다. */
  href: string;
  /** 지금 고른 장소인지 여부 (default: false) */
  isSelected?: boolean;
}

/** 핀 크기. Figma Pin의 `Size=S(32)`, `Size=L(64)` 변형이고, 사진 원은 핀 머리 안쪽에 들어갑니다. */
const PIN_SIZE = {
  small: { width: 32, height: 43, photo: 26, inset: 3 },
  large: { width: 47, height: 63, photo: 38, inset: 4.5 },
} as const;

/**
 * 지도 위 장소 핀입니다. Figma 메인홈 컴포넌트의 Pin(`Type=Neutral, Content=Image`)을 따릅니다.
 *
 * @remarks
 * - 핀 끝이 (`x`, `y`)에 오도록 그립니다. 기본은 작은 핀(32x43)이고, 고른 장소는 큰 핀(47x63)과 초록 동심원(166px)으로 그립니다.
 * - 동심원은 Figma `Type=Neutral-select` 변형처럼 핀 끝을 가운데로 둡니다.
 * - 링크라서 누르면 `href`로 이동합니다. 고른 핀은 `aria-current`로 알립니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PlacePin name="젠틀 몬스터 성수 팝업" thumbnailUrl="" x={320} y={297} href="/?place=popup&place-id=11" isSelected />
 * ```
 */
const PlacePin = ({ name, thumbnailUrl, x, y, href, isSelected = false }: PlacePinProps) => {
  const t = useTranslations("PlacePin");
  const size = PIN_SIZE[isSelected ? "large" : "small"];

  const pin = (
    <span
      className="absolute block"
      style={
        isSelected
          ? { left: 59, top: 21, width: size.width, height: size.height }
          : { left: -size.width / 2, top: -size.height, width: size.width, height: size.height }
      }
    >
      {/* TODO(수현): 확인 필요 - Talk to Figma로 핀 그림자 값을 읽을 수 없어 FI-FE 장소 마커 그림자(0 3px 4px 17%)를 쓴다. */}
      <svg
        viewBox="0 0 32 43"
        aria-hidden="true"
        className="absolute inset-0 size-full drop-shadow-[0_3px_4px_rgba(0,0,0,0.17)]"
      >
        <path
          d="M16 42.5c-.6 0-1.1-.3-1.4-.8L4.2 26.6A16 16 0 1 1 27.8 26.6L17.4 41.7c-.3.5-.8.8-1.4.8Z"
          className="fill-neutral-normal-default"
        />
      </svg>
      <span
        className="absolute overflow-hidden rounded-full bg-labelsVibrant-quaternary"
        style={{ left: size.inset, top: size.inset, width: size.photo, height: size.photo }}
      >
        {thumbnailUrl && (
          <Image
            src={thumbnailUrl}
            alt=""
            fill
            sizes={`${size.photo}px`}
            className="object-cover"
          />
        )}
      </span>
    </span>
  );

  return (
    <Link
      href={href}
      scroll={false}
      aria-label={t(isSelected ? "selectedAriaLabel" : "ariaLabel", { name })}
      aria-current={isSelected ? "true" : undefined}
      className={cn("absolute block size-0", isSelected ? "z-20" : "z-10")}
      style={{ left: x, top: y }}
    >
      {isSelected ? (
        // Figma 동심원(166px)은 바깥 두 원이 가운데가 비치는 방사형 그라데이션이고, 안쪽 두 원은 #0aa874 33%와 100%다.
        // TODO(수현): 확인 필요 - Talk to Figma로 바깥 두 원의 레이어 불투명도를 읽을 수 없어 시안 캡처에 맞춰 20%, 30%로 둔다.
        <span className="absolute left-[-83px] top-[-83px] size-[166px]">
          <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(10,168,116,0)_0%,rgba(10,168,116,0.2)_100%)]" />
          <span className="absolute left-[36.5px] top-[36.5px] size-[93px] rounded-full bg-[radial-gradient(circle,rgba(10,168,116,0)_0%,rgba(10,168,116,0.3)_100%)]" />
          <span className="absolute left-[59.75px] top-[59.75px] size-[46.5px] rounded-full bg-[rgba(10,168,116,0.33)]" />
          <span className="absolute left-[70.85px] top-[70.85px] size-[24.3px] rounded-full bg-[#0aa874]" />
          {pin}
        </span>
      ) : (
        pin
      )}
    </Link>
  );
};

export default PlacePin;
