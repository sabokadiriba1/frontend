// components/exams/AvailableExams.tsx
import { BookOpenIcon, CalendarIcon, ClockIcon } from "@heroicons/react/20/solid";
import { useModal } from "../../hooks/useModal";
import { useState } from "react";
import ExamInstructionsModal from "../../components/common/ExamInstructionsModal";
import Badge from "../../components/ui/badge/Badge";

import { useNavigate } from "react-router";

export default function AvailableExams() {
  const [selectedExam, setSelectedExam] = useState<any>(null);
  const { isOpen, openModal, closeModal } = useModal();
  const navigate = useNavigate();
  const exams = [
    {
      id: 1,
      subject: "Mathematics",
      duration: "60 mins",
      startTime: "2025-10-05 10:00 AM",
      deadline: "2025-10-05 11:30 AM",
      status: "Upcoming",
      code: "MATH2024",
      questions: 25,
      totalMarks: 100,
    },
    {
      id: 2,
      subject: "Physics",
      duration: "45 mins",
      startTime: "2025-10-06 2:00 PM",
      deadline: "2025-10-06 3:00 PM",
      status: "Ongoing",
      code: "PHYS2024",
      questions: 20,
      totalMarks: 80,
    },
    {
      id: 3,
      subject: "Chemistry",
      duration: "90 mins",
      startTime: "2025-10-07 9:00 AM",
      deadline: "2025-10-07 11:00 AM",
      status: "Upcoming",
      code: "CHEM2024",
      questions: 30,
      totalMarks: 120,
    },
  ];


  const handleStartExam = (enteredCode: string) => {
    return selectedExam && enteredCode === selectedExam.code;
  };

  const handleNavigateToExam = () => {
    console.log(`Navigating to exam: ${selectedExam?.subject}`);
     navigate('/stakeholder/exam')
  };

   const handleExamClick = (exam: any) => {
    setSelectedExam(exam);
    openModal();
  };

  return (
    <div className="p-6">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white/90 mb-2">
          Available Exams
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Select an exam to view instructions and start when ready
        </p>
      </div>

      {/* Table Header - Desktop */}
      <div className="hidden lg:block">
        <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 mb-4">
          <div className="col-span-4">
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Exam Details
            </span>
          </div>
          <div className="col-span-2 text-center">
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Duration
            </span>
          </div>
          <div className="col-span-3 text-center">
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Time Frame
            </span>
          </div>
          <div className="col-span-2 text-center">
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Questions
            </span>
          </div>
          <div className="col-span-1 text-center">
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Status
            </span>
          </div>
        </div>

        {/* Exam List - Desktop */}
        <div className="space-y-3">
          {exams.map((exam) => (
            <div
              key={exam.id}
              onClick={() => handleExamClick(exam)}
              className="grid grid-cols-12 gap-4 px-6 py-4 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 cursor-pointer transition-all hover:shadow-md hover:border-gray-300 dark:hover:border-gray-600"
            >
              {/* Exam Details */}
              <div className="col-span-4 flex items-center space-x-4">
                <div className="flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <BookOpenIcon className="text-blue-600 dark:text-blue-400 size-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-white/90">
                    {exam.subject}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Total Marks: {exam.totalMarks}
                  </p>
                </div>
              </div>

              {/* Duration */}
              <div className="col-span-2 flex items-center justify-center">
                <div className="text-center">
                  <ClockIcon className="w-4 h-4 text-gray-400 mx-auto mb-1" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {exam.duration}
                  </span>
                </div>
              </div>

              {/* Time Frame */}
              <div className="col-span-3 flex items-center justify-center">
                <div className="text-center">
                  <CalendarIcon className="w-4 h-4 text-gray-400 mx-auto mb-1" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {exam.startTime.split(' ')[0]}
                  </span>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {exam.startTime.split(' ')[1]} {exam.startTime.split(' ')[2]}
                  </p>
                </div>
              </div>

              {/* Questions */}
              <div className="col-span-2 flex items-center justify-center">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {exam.questions} Questions
                </span>
              </div>

              {/* Status */}
              <div className="col-span-1 flex items-center justify-center">
                <Badge color={exam.status === "Ongoing" ? "success" : "warning"}>
                  {exam.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile View */}
      <div className="lg:hidden space-y-4">
        {exams.map((exam) => (
          <div
            key={exam.id}
            onClick={() => handleExamClick(exam)}
            className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] cursor-pointer transition-all hover:shadow-md hover:border-gray-300 dark:hover:border-gray-700"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <BookOpenIcon className="text-blue-600 dark:text-blue-400 size-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-white/90">
                    {exam.subject}
                  </h4>
                  <Badge color={exam.status === "Ongoing" ? "success" : "warning"} >
                    {exam.status}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <ClockIcon className="w-4 h-4 mr-2" />
                  <span>{exam.duration}</span>
                </div>
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  <span>{exam.questions} Questions</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-gray-600 dark:text-gray-400">
                  <strong>Start:</strong> {exam.startTime}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  <strong>Marks:</strong> {exam.totalMarks}
                </div>
              </div>
            </div>

            {/* Deadline */}
            <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <ClockIcon className="w-4 h-4 mr-2" />
                <span><strong>Deadline:</strong> {exam.deadline}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {exams.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
            <BookOpenIcon className="text-gray-400 size-8" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-2">
            No Exams Available
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            There are no exams scheduled at the moment. Please check back later.
          </p>
        </div>
      )}

      {/* Modal */}
      {selectedExam && (
        <ExamInstructionsModal
          exam={selectedExam}
          isOpen={isOpen}
          onClose={closeModal}
          onStartExam={handleStartExam}
          onNavigateToExam={handleNavigateToExam}
        />
      )}
    </div>
  );
}