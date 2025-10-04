// components/ExamResult/DetailedResultCard.tsx
import { useState } from "react";

interface Question {
  id: number;
  question: string;
  choices: {
    id: string;
    text: string;
    isCorrect: boolean;
    isSelected: boolean;
  }[];
  explanation?: string;
}

export default function DetailedResultCard() {
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(null);

  // Sample data - replace with actual API data
  const questions: Question[] = [
    {
      id: 1,
      question: "What is the capital of France?",
      choices: [
        { id: "A", text: "London", isCorrect: false, isSelected: false },
        { id: "B", text: "Paris", isCorrect: true, isSelected: true },
        { id: "C", text: "Berlin", isCorrect: false, isSelected: false },
        { id: "D", text: "Madrid", isCorrect: false, isSelected: false }
      ],
      explanation: "Paris is the capital and most populous city of France."
    },
    {
      id: 2,
      question: "Which of the following is not a programming language?",
      choices: [
        { id: "A", text: "Python", isCorrect: false, isSelected: true },
        { id: "B", text: "Java", isCorrect: false, isSelected: false },
        { id: "C", text: "HTML", isCorrect: true, isSelected: false },
        { id: "D", text: "C++", isCorrect: false, isSelected: false }
      ],
      explanation: "HTML is a markup language, not a programming language."
    }
    // Add more questions...
  ];

  const toggleQuestion = (questionId: number) => {
    setExpandedQuestion(expandedQuestion === questionId ? null : questionId);
  };

  const getQuestionStatus = (question: Question) => {
    const selectedChoice = question.choices.find(choice => choice.isSelected);
    const correctChoice = question.choices.find(choice => choice.isCorrect);
    
    if (!selectedChoice) return "skipped";
    if (selectedChoice.isCorrect) return "correct";
    return "wrong";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "correct": return "text-green-600 bg-green-50 border-green-200";
      case "wrong": return "text-red-600 bg-red-50 border-red-200";
      case "skipped": return "text-gray-600 bg-gray-50 border-gray-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  return (
    <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
      <h4 className="mb-6 text-lg font-semibold text-gray-800 dark:text-white/90">
        Detailed Results
      </h4>

      <div className="space-y-4">
        {questions.map((question) => {
          const status = getQuestionStatus(question);
          const isExpanded = expandedQuestion === question.id;

          return (
            <div key={question.id} className="border border-gray-200 rounded-lg dark:border-gray-700">
              {/* Question Header */}
              <button
                onClick={() => toggleQuestion(question.id)}
                className="flex items-center justify-between w-full p-4 text-left"
              >
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getStatusColor(status)}`}>
                    Q{question.id}
                  </span>
                  <span className="font-medium text-gray-800 dark:text-white/90">
                    {question.question}
                  </span>
                </div>
                <svg
                  className={`w-5 h-5 text-gray-500 transform transition-transform ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                  {/* Choices */}
                  <div className="space-y-2 mb-4">
                    {question.choices.map((choice) => (
                      <div
                        key={choice.id}
                        className={`p-3 rounded-lg border-2 ${
                          choice.isCorrect
                            ? "bg-green-50 border-green-200 text-green-800"
                            : choice.isSelected
                            ? "bg-red-50 border-red-200 text-red-800"
                            : "bg-gray-50 border-gray-200 text-gray-800"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-medium">{choice.id}.</span>
                          <span>{choice.text}</span>
                          {choice.isCorrect && (
                            <span className="ml-auto text-sm font-medium text-green-600">✓ Correct Answer</span>
                          )}
                          {choice.isSelected && !choice.isCorrect && (
                            <span className="ml-auto text-sm font-medium text-red-600">✗ Your Choice</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Explanation */}
                  {question.explanation && (
                    <div className="p-3 bg-blue-50 rounded-lg dark:bg-blue-900/20">
                      <h5 className="font-medium text-blue-800 dark:text-blue-300 mb-1">Explanation</h5>
                      <p className="text-sm text-blue-700 dark:text-blue-400">{question.explanation}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}