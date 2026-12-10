interface UserNameProps {
  nickname: string;
  /** 이름이 길 때 잘리는 폭 (예: "max-w-24") */
  nameMaxWidth?: string;
  className?: string;
}

// "최민수님". 이름이 길면 이름만 말줄임하고 "님"은 항상 남긴다
export const UserName = ({
  nickname,
  nameMaxWidth = "max-w-24",
  className = "",
}: UserNameProps) => (
  <span className={`flex min-w-0 items-baseline ${className}`}>
    <span className={`truncate ${nameMaxWidth}`}>{nickname}</span>
    <span className="shrink-0">님</span>
  </span>
);
