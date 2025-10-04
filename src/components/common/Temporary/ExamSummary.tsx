import React, { useState } from "react";
import { Link } from "react-router";
import { ChevronLeftIcon } from "../../../icons";

interface Question {
  id: number;
  description: string;
  status: "answered" | "unanswered";
}

interface ExamSummaryProps {
  totalQuestions: number;
  answeredQuestions: number[];
  onQuestionClick: (qIndex: number) => void;
  currentQuestion?: number;
  onSubmitExam: () => void;
  isSubmitting?: boolean;
  questions?: { id: number; description: string }[]; // Optional: if you have actual question texts
}

const ExamSummary: React.FC<ExamSummaryProps> = ({
  totalQuestions,
  answeredQuestions,
  onQuestionClick,
  currentQuestion,
  onSubmitExam,
  isSubmitting = false,
  questions: propQuestions, // Actual question descriptions if available
}) => {
  const questions: Question[] = Array.from({ length: totalQuestions }, (_, i) => {
    const questionNumber = i + 1;
    const status: Question["status"] = answeredQuestions.includes(questionNumber) 
      ? "answered" 
      : "unanswered";

    // Use actual question description if provided, otherwise fallback
    const actualQuestion = propQuestions?.find(q => q.id === questionNumber);
    const description = actualQuestion?.description || `Question ${questionNumber}`;

    return {
      id: questionNumber,
      description: description,
      status: status,
    };
  });

  const getStatusText = (status: Question["status"]) => {
    switch (status) {
      case "answered":
        return "Answered";
      case "unanswered":
        return "Not Answered";
      default:
        return "Not Viewed";
    }
  };

  const getStatusColor = (status: Question["status"]) => {
    switch (status) {
      case "answered":
        return "text-green-600";
      case "unanswered":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const truncateDescription = (text: string, maxLength: number = 60) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  const handleSubmit = () => {
    if (window.confirm("Are you sure you want to submit the exam? This action cannot be undone.")) {
      onSubmitExam();
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-sm border">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Exam Summary</h2>
      
      {/* Status Legend */}
      <div className="mb-3 flex gap-4 text-xs">
        <div className="flex items-center">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
          <span>Answered</span>
        </div>
        <div className="flex items-center">
          <div className="w-2 h-2 bg-red-500 rounded-full mr-1"></div>
          <span>Not Answered</span>
        </div>
        <div className="flex items-center">
          <div className="w-2 h-2 bg-blue-500 rounded-full mr-1"></div>
          <span>Current</span>
        </div>
      </div>

      {/* Questions List - Compact Row Style */}
      <div className="space-y-1 max-h-80 overflow-y-auto mb-4 border rounded">
        {questions.map((question) => {
          const isCurrent = currentQuestion === question.id;
          return (
            <button
              key={question.id}
              onClick={() => onQuestionClick(question.id)}
              className={`w-full p-2 text-left grid grid-cols-12 items-center gap-2 hover:bg-gray-50 transition-colors ${
                isCurrent ? 'bg-blue-50 border-l-4 border-l-blue-500' : 'border-l-4 border-l-transparent'
              }`}
              title={question.description} // Show full description on hover
            >
              {/* Question Number */}
              <div className="col-span-1 flex items-center justify-center">
                <div className={`w-6 h-6 rounded text-xs flex items-center justify-center font-medium ${
                  isCurrent 
                    ? 'bg-blue-500 text-white' 
                    : question.status === 'answered' 
                      ? 'bg-green-500 text-white' 
                      : 'bg-gray-300 text-gray-700'
                }`}>
                  {question.id}
                </div>
              </div>

              {/* Question Description - Truncated */}
              <div className="col-span-7">
                <div className="text-sm text-gray-800 text-left truncate" title={question.description}>
                  {truncateDescription(question.description)}
                </div>
              </div>

              {/* Status */}
              <div className="col-span-4 text-right">
                <span className={`text-xs font-medium ${getStatusColor(question.status)}`}>
                  {getStatusText(question.status)}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Summary Stats */}
      <div className="mb-4 grid grid-cols-3 gap-3 text-sm">
        <div className="text-center p-2 bg-green-50 rounded border">
          <div className="font-bold text-green-700">{answeredQuestions.length}</div>
          <div className="text-green-600 text-xs">Answered</div>
        </div>
        <div className="text-center p-2 bg-red-50 rounded border">
          <div className="font-bold text-red-700">{totalQuestions - answeredQuestions.length}</div>
          <div className="text-red-600 text-xs">Not Answered</div>
        </div>
        <div className="text-center p-2 bg-blue-50 rounded border">
          <div className="font-bold text-blue-700">{totalQuestions}</div>
          <div className="text-blue-600 text-xs">Total</div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <Link
          to="/exam/exam-result"
          className="inline-flex items-center text-sm text-gray-600 transition-colors hover:text-gray-800"
        >
          <ChevronLeftIcon className="size-4 mr-1" />
          Exam Result
        </Link>
        
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className={`px-4 py-2 rounded text-sm font-medium text-white transition-all ${
            isSubmitting 
              ? "bg-gray-400 cursor-not-allowed" 
              : "bg-red-600 hover:bg-red-700"
          }`}
        >
          {isSubmitting ? (
            <div className="flex items-center">
              <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Submitting...
            </div>
          ) : (
            "Submit Exam"
          )}
        </button>
      </div>
    </div>
  );
};

export default ExamSummary;