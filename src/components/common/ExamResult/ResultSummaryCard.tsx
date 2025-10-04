// components/ExamResult/ResultSummaryCard.tsx
export default function ResultSummaryCard() {
  const resultData = {
    totalQuestions: 50,
    correctAnswers: 35,
    wrongAnswers: 10,
    skippedQuestions: 5,
    score: 70,
    totalMarks: 100,
    timeTaken: "45:30",
    rank: 15,
    totalStudents: 200
  };

  const percentage = (resultData.correctAnswers / resultData.totalQuestions) * 100;

  return (
    <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
      <h4 className="mb-6 text-lg font-semibold text-gray-800 dark:text-white/90">
        Exam Summary
      </h4>
      
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="p-4 text-center bg-green-50 rounded-lg dark:bg-green-900/20">
          <div className="text-2xl font-bold text-green-600">{resultData.correctAnswers}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Correct</div>
        </div>
        
        <div className="p-4 text-center bg-red-50 rounded-lg dark:bg-red-900/20">
          <div className="text-2xl font-bold text-red-600">{resultData.wrongAnswers}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Wrong</div>
        </div>
        
        <div className="p-4 text-center bg-gray-50 rounded-lg dark:bg-gray-800">
          <div className="text-2xl font-bold text-gray-600">{resultData.skippedQuestions}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Skipped</div>
        </div>
        
        <div className="p-4 text-center bg-blue-50 rounded-lg dark:bg-blue-900/20">
          <div className="text-2xl font-bold text-blue-600">{resultData.totalQuestions}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Total</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-6">
        <div className="flex justify-between mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Overall Score</span>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{percentage.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
          <div 
            className="bg-green-600 h-2.5 rounded-full" 
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-2 gap-4 mt-6 md:grid-cols-3">
        <div className="p-3 text-center">
          <div className="text-lg font-bold text-gray-800 dark:text-white">{resultData.score}/{resultData.totalMarks}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Marks</div>
        </div>
        <div className="p-3 text-center">
          <div className="text-lg font-bold text-gray-800 dark:text-white">{resultData.timeTaken}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Time Taken</div>
        </div>
        <div className="p-3 text-center">
          <div className="text-lg font-bold text-gray-800 dark:text-white">#{resultData.rank}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Rank</div>
        </div>
      </div>
    </div>
  );
}