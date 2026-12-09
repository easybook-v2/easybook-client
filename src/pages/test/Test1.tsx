import { useState } from "react";
import { useGetBookWords, usePostWordAssessment } from "../../hooks";
import type { IWordAssessmentRequest } from "../../apis/postWordAssessment";
import { useNavigate, useParams } from "react-router-dom";
import { BackButton } from "../../components";
import { clearSavedReadingLevel } from "../../lib/readingLevel";

export const Test1 = () => {
  const { id } = useParams<{ id: string }>();
  const { mutate, error, isPending } = usePostWordAssessment(id ?? "");
  const navigate = useNavigate();

  // 책 본문에서 뽑아 둔 어휘 테스트 단어
  const {
    data: wordsData,
    isLoading: isWordsLoading,
    error: wordsError,
  } = useGetBookWords(id);
  const words = wordsData?.words ?? [];

  const [selectedWords, setSelectedWords] = useState<string[]>([]);

  const toggleWord = (word: string) => {
    if (selectedWords.includes(word)) {
      setSelectedWords(selectedWords.filter((w) => w !== word));
    } else {
      setSelectedWords([...selectedWords, word]);
    }
  };

  const handleSubmit = () => {
    // API 요청 형식에 맞게 변환
    const wordAssessments: IWordAssessmentRequest[] = words.map((word) => ({
      word,
      knows: selectedWords.includes(word),
    }));

    console.log("전송 데이터:", wordAssessments);
    mutate(wordAssessments);
  };

  const handleSkip = () => {
    if (!id) return;
    // 건너뛰면 이전 테스트의 추천 단계도 보여주지 않는다
    clearSavedReadingLevel();
    navigate(`/read/${id}/1`);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-lg">
        {/* 제목: 뒤로가기 아이콘은 첫 줄 앞에 맞춘다 */}
        <div className="mb-12 flex items-start gap-1">
          <BackButton
            to={id ? `/detail/${id}` : undefined}
            className="-ml-2 -mt-0.5 sm:mt-0.5"
          />
          <div className="min-w-0">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 leading-tight">
              알고 있는 단어를
              <br />
              골라보세요.
            </h1>
            <p className="text-base text-gray-400">
              선택한 책에서 발췌된 어휘입니다
            </p>
          </div>
        </div>

        {/* 단어 그리드 */}
        {isWordsLoading && (
          <p className="mb-12 text-center text-base text-gray-400">
            단어를 불러오는 중입니다...
          </p>
        )}
        {wordsError && (
          <p className="mb-12 text-center text-base text-gray-400">
            단어를 불러오지 못했어요. 건너뛰고 바로 읽을 수 있어요.
          </p>
        )}
        <div className="grid grid-cols-3 gap-4 mb-12">
          {words.map((word) => (
            <button
              key={word}
              onClick={() => toggleWord(word)}
              disabled={isPending}
              className={`
                py-6 px-3 rounded-xl text-xl sm:text-2xl font-bold
                transition-all duration-200
                ${
                  selectedWords.includes(word)
                    ? "bg-teal-500 text-white shadow-lg scale-105"
                    : "bg-gray-50 text-gray-300"
                }
                hover:scale-105 active:scale-95
                disabled:opacity-50 disabled:cursor-not-allowed
              `}
            >
              {word}
            </button>
          ))}
        </div>

        {/* 버튼 그룹 */}
        <div className="space-y-3">
          {/* 선택완료 버튼 */}
          <button
            onClick={handleSubmit}
            disabled={isPending || words.length === 0}
            className="w-full bg-teal-500 text-white py-5 rounded-2xl text-xl font-bold
             hover:bg-teal-600 active:bg-teal-700 transition-all
             shadow-lg hover:shadow-xl
             disabled:opacity-50 disabled:cursor-not-allowed"
          >
            선택완료
          </button>

          {/* 건너뛰기 버튼 (작고 회색) */}
          <button
            onClick={handleSkip}
            disabled={isPending}
            className="w-full mt-4 text-sm text-gray-400 font-medium
             bg-transparent shadow-none hover:text-gray-500 transition-colors"
          >
            건너뛰기
          </button>
        </div>

        {/* 에러 메시지 */}
        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-red-600 text-sm">
              오류가 발생했습니다. 다시 시도해주세요.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
