import { useMutation } from "@tanstack/react-query";
import { postWordAssessment } from "../apis/postWordAssessment";
import type { IWordAssessmentRequest } from "../apis/postWordAssessment";
import { useNavigate } from "react-router-dom";
import { saveReadingLevel } from "../lib/readingLevel";

export const usePostWordAssessment = (bookId: string) => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (words: IWordAssessmentRequest[]) =>
      postWordAssessment(bookId, words),
    onSuccess: (result) => {
      saveReadingLevel(result.estimated_level);
      // Test2는 이 state로 결과를 보여준다 (state가 없으면 바로 읽기 화면으로 보냄)
      // 단어 선택 화면은 기록에서 빼서, 이후 뒤로 가기가 책 상세로 이어지게 한다
      navigate(`/test2/${bookId}`, { state: result, replace: true });
    },
  });
};
