import { useState } from "react";
import { Skeleton } from "../feedback/Skeleton";

interface BookCoverProps {
  /**
   * undefined: 아직 책 정보를 받는 중 → 스켈레톤
   * null/잘못된 주소: 표지가 없는 책 → fallbackImage
   * 올바른 주소: 이미지를 받는 동안 스켈레톤, 받으면 이미지
   */
  src: string | null | undefined;
  alt: string;
  fallbackImage: string;
  /** 크기·둥글기·그림자는 쓰는 쪽에서 정한다 (예: "w-32 rounded-md shadow-md") */
  className?: string;
}

const isValidImageUrl = (url?: string | null): url is string =>
  !!url && (url.startsWith("http://") || url.startsWith("https://"));

const FRAME = "aspect-[2/3]";

// 이미지 로딩 상태는 src 가 바뀔 때마다 새로 시작해야 해서, 쓰는 쪽에서 key 로 초기화한다.
const LoadedCover = ({
  src,
  alt,
  fallbackImage,
  className,
}: Required<Omit<BookCoverProps, "src">> & { src: string }) => {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading",
  );

  if (status === "error") {
    return (
      <img
        src={fallbackImage}
        alt={alt}
        className={`${FRAME} object-cover ${className}`}
      />
    );
  }

  return (
    <div className={`relative overflow-hidden ${FRAME} ${className}`}>
      {status === "loading" && <Skeleton className="absolute inset-0" />}
      <img
        // 캐시에 있어 onLoad 보다 먼저 받아진 이미지도 잡는다
        ref={(el) => {
          if (el?.complete && el.naturalWidth > 0) setStatus("loaded");
        }}
        src={src}
        alt={alt}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
          status === "loaded" ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
};

// 책 표지. 로딩 → 이미지 → (실패 시) 예시 이미지를 한 곳에서 처리한다.
export const BookCover = ({
  src,
  alt,
  fallbackImage,
  className = "",
}: BookCoverProps) => {
  if (src === undefined) {
    return <Skeleton className={`${FRAME} ${className}`} />;
  }

  if (!isValidImageUrl(src)) {
    return (
      <img
        src={fallbackImage}
        alt={alt}
        className={`${FRAME} object-cover ${className}`}
      />
    );
  }

  return (
    <LoadedCover
      key={src}
      src={src}
      alt={alt}
      fallbackImage={fallbackImage}
      className={className}
    />
  );
};
