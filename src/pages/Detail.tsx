import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router";
import {
  BookCover,
  Header,
  PageTopBar,
  Skeleton,
  SkeletonText,
  Spinner,
} from "../components";
import { bookWordsQueryOptions } from "../hooks";
import { useGetBook } from "../model/useGetBook";
import Button from "../components/Button";
import { noImgIcon } from "../assets";

export default function Detail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data, isPending } = useGetBook(id);
  const queryClient = useQueryClient();
  const [isLoadingWords, setIsLoadingWords] = useState(false);

  // 테스트 단어를 모두 불러온 뒤에 단어 선택 페이지로 이동한다
  const handleClick = async () => {
    setIsLoadingWords(true);
    try {
      await queryClient.fetchQuery(bookWordsQueryOptions(id));
    } catch {
      // 실패해도 Test1에서 오류 안내와 건너뛰기를 보여준다
    }
    navigate(`/test1/${id}`);
  };

  return (
    <div>
      <Header />
      <PageTopBar />
      <section className="mx-auto w-full max-w-2xl px-4 pb-12 sm:px-6">
        <div className="flex justify-center flex-col items-center">
          <BookCover
            className="w-32 rounded-md shadow-md sm:w-40"
            src={isPending ? undefined : (data?.imageUrl ?? null)}
            alt={data?.title ?? "책 표지"}
            fallbackImage={noImgIcon}
          />
          <div className="my-3 flex flex-col justify-center items-center">
            {isPending ? (
              <>
                <Skeleton className="h-8 w-40 rounded" />
                <Skeleton className="mt-1 h-4 w-20 rounded" />
              </>
            ) : (
              <>
                <h1 className="text-2xl font-semibold">{data?.title}</h1>
                <small className="text-[12px]">{data?.author}</small>
              </>
            )}
          </div>
          <Button onClick={handleClick} disabled={isLoadingWords}>
            {isLoadingWords ? (
              <span className="inline-flex items-center justify-center gap-2">
                <Spinner size={22} className="text-white" />
                단어를 불러오는 중...
              </span>
            ) : (
              "읽기"
            )}
          </Button>
        </div>
        <hr className="my-6 border-t border-gray-200" />
        <h4 className="font-bold">설명</h4>
        {isPending ? (
          <SkeletonText lines={4} className="mt-2" />
        ) : (
          <p>{data?.description}</p>
        )}
      </section>
    </div>
  );
}
