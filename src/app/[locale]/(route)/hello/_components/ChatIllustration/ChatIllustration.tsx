import Image from "next/image";

/**
 * 서비스 소개의 채팅 그림입니다. 휴대폰 채팅 화면 양옆에 말풍선 두 개를 둡니다.
 *
 * @remarks
 * - 말풍선은 시안에서 휴대폰 뒤에 있습니다. 왼쪽 말풍선은 원본을 좌우로 뒤집어 씁니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <ChatIllustration />
 * ```
 */
const ChatIllustration = () => (
  <div className="relative h-[271px] w-[318px]">
    <Image
      src="/hello/chat-bubble-left.svg"
      alt=""
      width={50}
      height={50}
      className="absolute left-[17px] top-[188px] -scale-x-100"
    />
    <Image
      src="/hello/chat-bubble-right.svg"
      alt=""
      width={56}
      height={56}
      className="absolute left-[241px] top-[97px]"
    />
    <Image
      src="/hello/chat-phone.webp"
      alt=""
      width={200}
      height={271}
      className="absolute left-[59.5px] top-0"
    />
  </div>
);

export default ChatIllustration;
