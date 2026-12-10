interface ShelfHeaderProps {
  title: string;
  // 모두보기로 펼친 상태인지
  isExpanded: boolean;
  // 책을 받는 중에는 펼치거나 접을 수 없다
  isToggleDisabled: boolean;
  onToggle: () => void;
}

// 책 목록 위의 제목과 "모두보기/접기" 버튼
export const ShelfHeader = ({
  title,
  isExpanded,
  isToggleDisabled,
  onToggle,
}: ShelfHeaderProps) => (
  <div className="mb-4 flex items-center justify-between">
    <h2 className="text-xl font-bold">{title}</h2>
    <button
      onClick={onToggle}
      disabled={isToggleDisabled}
      className="text-sm text-gray-600 transition-colors hover:text-gray-900 disabled:invisible"
    >
      {isExpanded ? "접기" : "모두보기"}
    </button>
  </div>
);
