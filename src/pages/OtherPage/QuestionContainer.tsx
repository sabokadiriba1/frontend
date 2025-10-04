import React from "react";
import { useNavigate } from "react-router"; // if you are using react-router

interface Option {
  id: number;
  text: string;
  points?: number;
}

interface QuestionContainerProps {
  questionNumber: number;
  totalQuestions: number;
  questionText: string;
  options: Option[];
  isFlagged?: boolean;
  onFlag?: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  isAnswered?: boolean;
  timeLeft?: string;
  onAnswer?: (optionId: number) => void;
  onFinish: () => void; 
}

const QuestionContainer: React.FC<QuestionContainerProps> = ({
  questionNumber,
  totalQuestions,
  questionText,
  options,
  isFlagged = false,
  onFlag,
  onPrev,
  onNext,
  isAnswered = false,
  timeLeft = "00:00:00",
  onAnswer,
  onFinish
}) => {
  const navigate = useNavigate();

  const handleNextOrFinish = () => {
    if (questionNumber === totalQuestions) {
      // 👉 redirect to overview page
       onFinish();
    } else {
      onNext && onNext();
    }
  };

  return (
    <div className="flex w-full bg-gray-50 p-4">
      {/* Left Panel */}
      <div className="w-48 bg-teal-50 border rounded shadow-sm p-4 flex flex-col justify-between">
        <div>
          <h2 className="font-bold text-lg">Question {questionNumber}</h2>
          <p className="text-sm text-gray-600 mt-1">
            {isAnswered ? "Answered" : "Not yet answered"}
          </p>
          <p className="text-sm text-gray-500 mt-2">Marked out of 1.00</p>
        </div>

        <button
          onClick={onFlag}
          className="mt-4 text-blue-500 hover:underline text-sm flex items-center gap-1"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M4 2a1 1 0 00-1 1v14a1 1 0 102 0v-4h6l1 2h4l-2-4 2-4h-4l-1 2H5V3a1 1 0 00-1-1z" />
          </svg>
          {isFlagged ? "Unflag question" : "Flag question"}
        </button>
      </div>

      {/* Right Main Content */}
      <div className="flex-1 bg-teal-50 border rounded shadow-sm ml-4 p-6 flex flex-col">
        {/* Timer */}
        <div className="flex justify-end mb-4">
          <div className="border border-red-400 text-red-500 px-3 py-1 rounded text-sm font-medium">
            Time left {timeLeft}
          </div>
        </div>

        {/* Question Text */}
        <p className="mb-4 text-gray-800">{questionText}</p>

        {/* Options */}
        <div className="space-y-2">
          {options.map((opt) => (
            <label
              key={opt.id}
              className="block p-2 border rounded cursor-pointer hover:bg-gray-50"
            >
              <input
                type="radio"
                name={`q-${questionNumber}`}
                className="mr-2"
                value={opt.id}
                onChange={() => onAnswer && onAnswer(opt.id)}
              />
              {opt.text}
            </label>
          ))}
        </div>

        {/* Navigation */}
        <div className="mt-auto flex justify-between pt-6">
          <button
            onClick={onPrev}
            disabled={questionNumber === 1}
            className="px-4 py-2 rounded bg-gray-300 text-gray-800 disabled:opacity-50"
          >
            Previous
          </button>
          <button
            onClick={handleNextOrFinish}
            className="px-4 py-2 rounded bg-blue-500 text-white"
          >
            {questionNumber === totalQuestions ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuestionContainer;
