// components/exams/ExamInstructionsModal.tsx
import { useState } from "react";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Input from "../form/input/InputField";
import Label from "../form/Label";
import axios from "axios";

interface Exam {
  id: number;
  subject: string;
  duration: string;
  startTime: string;
  deadline: string;
  status: string;
}

interface ExamInstructionsModalProps {
  exam: Exam;
  isOpen: boolean;
  onClose: () => void;
  onStartExam: (code: string) => boolean; // This would validate the code and return success status
  onNavigateToExam: () => void; // This would navigate to the actual exam page
}

type ModalStep = 'instructions' | 'code' | 'error';

export default function ExamInstructionsModal({ 
  exam, 
  isOpen, 
  onClose,
  onStartExam, 
  onNavigateToExam 
}: ExamInstructionsModalProps) {
  const [currentStep, setCurrentStep] = useState<ModalStep>('instructions');
  const [examCode, setExamCode] = useState('');
  const [error, setError] = useState('');
   const [attemptId, setAttemptId] = useState<Number>(0);
   const [examId, setExamId] = useState<Number>(0);
  const handleClose = () => {
    onClose();
    // Reset state when closing
    setTimeout(() => {
      setCurrentStep('instructions');
      setExamCode('');
      setError('');
    }, 300);
  };

  const handleContinue = () => {
    setCurrentStep('code');
    setError('');
  };

  const handleStartExam = async () => {
    // Validate exam code
    const isValid = onStartExam(examCode);
    if (isValid) {
       const savedExamId = localStorage.getItem("examId");
       const savedAttemptId = localStorage.getItem("attemptId");

    if (savedExamId && savedAttemptId) {
      // Restore previous attempt
      setExamId(Number(savedExamId));
      setAttemptId(Number(savedAttemptId));
      } 
      else {
      try {
        // Call backend to create a new attempt
        const res = await axios.post(
          "http://127.0.0.1:8000/api/transactions/1/start_attempt/",
          { user_id: 1 },
          {
            headers: {
              Authorization: `Bearer gfdfuhgksdghdfk`, // replace with real token
            },
          }
        );

        const { examId: returnedExamId, attemptId: returnedAttemptId } = res.data;

        // Save to localStorage
        localStorage.setItem("examId", returnedExamId);
        localStorage.setItem("attemptId", returnedAttemptId);

        // Update state
        setExamId(returnedExamId);
        setAttemptId(returnedAttemptId);

        console.log("New exam attempt started:", returnedExamId, returnedAttemptId);
      } catch (err) {
        console.error("Error starting exam attempt:", err);
      }}
      handleClose();
      onNavigateToExam();
    
  } 
    else {
      setError('Invalid exam code. Please check with your instructor and try again.');
      setCurrentStep('error');
    }
  };

  const handleRetry = () => {
    setCurrentStep('code');
    setError('');
  };

  const handleBackToInstructions = () => {
    setCurrentStep('instructions');
    setError('');
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} className="max-w-[600px] m-4">
      <div className="no-scrollbar relative w-full max-w-[600px] overflow-y-auto rounded-3xl bg-white p-4 dark:bg-gray-900 lg:p-8">
        
        {/* Instructions Step */}
        {currentStep === 'instructions' && (
          <div className="space-y-6">
            <div className="px-2 pr-14">
              <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">
                Exam Instructions - {exam.subject}
              </h4>
              <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
                Please read the instructions carefully before starting the exam.
              </p>
            </div>

            <div className="custom-scrollbar max-h-[400px] overflow-y-auto px-2 pb-3 space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg dark:bg-blue-900/20">
                <h5 className="font-semibold text-gray-800 dark:text-white/90 mb-2">
                  Important Information
                </h5>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Duration: {exam.duration}</li>
                  <li>• Start Time: {exam.startTime}</li>
                  <li>• Deadline: {exam.deadline}</li>
                  <li>• Ensure you have a stable internet connection</li>
                  <li>• Do not refresh the page during the exam</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h5 className="font-semibold text-gray-800 dark:text-white/90">
                  Exam Rules
                </h5>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• You must complete the exam in one sitting</li>
                  <li>• The timer will start when you begin the exam</li>
                  <li>• You cannot pause the exam once started</li>
                  <li>• All answers are final once submitted</li>
                  <li>• Any form of cheating will result in disqualification</li>
                </ul>
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg dark:bg-yellow-900/20">
                <h5 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                  Before You Continue
                </h5>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  Make sure you are in a quiet environment and have all necessary materials ready.
                  You will need an exam code from your instructor to proceed.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 px-2 pt-4 border-t border-gray-200 dark:border-gray-700">
              <Button size="sm" variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button size="sm" onClick={handleContinue}>
                Continue
              </Button>
            </div>
          </div>
        )}

        {/* Code Input Step */}
        {currentStep === 'code' && (
          <div className="space-y-6">
            <div className="px-2">
              <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">
                Enter Exam Code
              </h4>
              <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
                Please enter the exam code provided by your instructor to start the {exam.subject} exam.
              </p>
            </div>

            <div className="px-2 space-y-4">
              <div>
                <Label htmlFor="examCode">Exam Code</Label>
                <Input
                  id="examCode"
                  type="text"
                  placeholder="Enter exam code"
                  value={examCode}
                  onChange={(e) => setExamCode(e.target.value)}
                  className="mt-2"
                />
              </div>

              <div className="p-4 bg-gray-50 rounded-lg dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <strong>Note:</strong> The exam code is case-sensitive. Make sure to enter it exactly as provided by your instructor.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 px-2 pt-4 border-t border-gray-200 dark:border-gray-700">
              <Button size="sm" variant="outline" onClick={handleBackToInstructions}>
                Back
              </Button>
              <Button 
                size="sm" 
                onClick={handleStartExam} 
                disabled={!examCode.trim()}
              >
                Start Exam
              </Button>
            </div>
          </div>
        )}

        {/* Error Step */}
        {currentStep === 'error' && (
          <div className="space-y-6">
            <div className="px-2 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center dark:bg-red-900/20">
                <svg className="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">
                Invalid Code
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {error}
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 px-2 pt-4">
              <Button size="sm" variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button size="sm" onClick={handleRetry}>
                Try Again
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}