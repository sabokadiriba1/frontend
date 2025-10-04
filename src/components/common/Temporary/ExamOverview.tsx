import React from "react";

interface ExamOverviewProps {
  totalQuestions: number;
  currentQuestion: number;
  answeredQuestions: number[];
  flaggedQuestions: number[];
  onQuestionClick: (questionNumber: number) => void;
}

const ExamOverview: React.FC<ExamOverviewProps> = ({
  totalQuestions,
  currentQuestion,
  answeredQuestions,
  flaggedQuestions,
  onQuestionClick,
}) => {
  const questions = Array.from({ length: totalQuestions }, (_, i) => i + 1);

  return (
    <div className="w-full max-w-full bg-white border border-gray-300 flex flex-col">  
      {/* Exam Overview */}
      <div className="p-3 sm:p-4 flex-1 overflow-y-auto">
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 xl:grid-cols-8 gap-2">
          {questions.map((num) => {
            const isCurrent = num === currentQuestion;
            const isAnswered = answeredQuestions.includes(num);
            const isFlagged = flaggedQuestions.includes(num);

            return (
              <button
                key={num}
                onClick={() => onQuestionClick(num)}
                className={`relative w-8 h-8 rounded border flex items-center justify-center font-medium text-sm transition
                  ${
                    isCurrent
                      ? "border-blue-500 ring-2 ring-blue-300"
                      : "border-gray-400"
                  }
                  ${!isAnswered ? "bg-white text-gray-800" : ""}
                `}
              >
                {/* Half-filled background for answered */}
                {isAnswered && (
                 <div className="absolute bottom-0 w-full h-2/3 bg-gray-700 opacity-80"></div>
                )}

                {/* Real flag for flagged */}
                {isFlagged && (
                <span
                    className="absolute right-[2px] top-0 w-0 h-0 border-t-[6px] border-t-red-500 border-l-[6px] border-l-transparent"
                    ></span>
                )}

                <span className="z-10">{num}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ExamOverview;