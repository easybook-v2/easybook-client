import { ProgressBar } from "../ProgressBar";

interface ReadTitleProps {
  title?: string;
  author?: string;
  page?: number;
  totalPage?: number;
  /** 읽은 정도(0~100) */
  percent: number;
}

// 읽기 화면 상단의 장 정보 / 제목 / 저자. 뒤로 가기 버튼 옆(PageTopBar 안)에 놓인다.
export const ReadTitle = ({
  title,
  author,
  page,
  totalPage,
  percent,
}: ReadTitleProps) => (
  // 오른쪽 여백은 왼쪽 뒤로 가기 버튼 폭과 맞춰 글자를 화면 가운데에 둔다
  <div className="pr-9 text-center">
    <div className="text-sm font-semibold text-slate-700">
      {totalPage}장 중 제{page}장 · {percent}%
    </div>
    <div className="mt-2 text-xl font-bold text-slate-900">{title}</div>
    <div className="mt-1 text-sm text-slate-600">{author}</div>
    <ProgressBar percent={percent} className="mx-auto mt-2 max-w-48" />
  </div>
);
