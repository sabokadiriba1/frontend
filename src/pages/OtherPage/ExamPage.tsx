import React, { useState, useEffect } from "react";
import axios from "axios";
import DetailLayout from "../../layout/DetailLayout";
import MainContainer from "../../components/common/MainContainer";
import CustomContainer from "../../components/common/CustomContainer";
import LeftAsideContainer from "../../components/common/LeftAside";
import ComponentCard from "../../components/common/ComponentCard";
import ExamOverview from "../../components/common/Temporary/ExamOverview";
import Label from "../../components/form/Label";
import QuestionContainer from "./QuestionContainer";
import AppHeaderSimple from "../../layout/AppHeaderSimple";
import ExamSummary from "../../components/common/Temporary/ExamSummary";

// ✅ Types
type Option = {
  id: number;
  text: string;
  points?: number;
};

type Question = {
  id: number;
  text: string;
  options: Option[];
};

function ExamPage() {
  const [currentQuestion, setCurrentQuestion] = useState<number>(1);
  const [flaggedQuestions, setFlaggedQuestions] = useState<number[]>([]);
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<{ evaluation_sheet_id: number; choice_id: number }[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [attemptId, setAttemptId] = useState<Number>(0);
  const [examId, setExamId] = useState<Number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
const handleStartExam = async () => {
    const savedExamId = localStorage.getItem("examId");
    const savedAttemptId = localStorage.getItem("attemptId");

    if (savedExamId && savedAttemptId) {
      // Restore previous attempt
      setExamId(Number(savedExamId));
      setAttemptId(Number(savedAttemptId));
      console.log("Restored exam attempt:", savedExamId, savedAttemptId);
    } else {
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
      }
    }
  };
   // ✅ Restore attemptId from localStorage 
 useEffect(() => {
  const savedExamId = localStorage.getItem("examId");
  const savedAttemptId = localStorage.getItem("attemptId");

  if (savedExamId && savedAttemptId) {
    // Restore existing attempt
    setExamId(Number(savedExamId));
    setAttemptId(Number(savedAttemptId));
  } else {
    // No saved attempt, optionally throw error or block
    console.error("No previous attempt found. Cannot start a new attempt on this page.");
    // Optionally: show a message to the user instead of starting a new attempt
  }
}, []);


  // ✅ Fetch questions from API
  useEffect(() => {
  if (examId && attemptId) {
    axios
      .get(`http://127.0.0.1:8000/api/transactions/${examId}/attempts/${attemptId}/questions/`)
      .then((response) => {
        const data = response.data;
        const formatted: Question[] = data.questions.map(
          (question: {
            id: number;
            question: { description: string; choices: any[] };
          }) => ({
            id: question.id,
            text: question.question.description,
            options: question.question.choices.map((c: any) => ({
              id: c.id,
              text: c.description,
              points: c.points,
            })),
          })
        );
        setQuestions(formatted);
      })
      .catch((err) => console.error("Error fetching questions:", err));
  }
}, [examId, attemptId]);

  const totalQuestions = questions.length;

  const toggleFlag = () => {
    setFlaggedQuestions((prev) =>
      prev.includes(currentQuestion)
        ? prev.filter((q) => q !== currentQuestion)
        : [...prev, currentQuestion]
    );
  };

  // const handleAnswer = (optionIndex: number) => {
  //   if (!answeredQuestions.includes(currentQuestion)) {
  //     setAnsweredQuestions((prev) => [...prev, currentQuestion]);    
  //   }
  // };
const handleAnswer = async (choiceId: number, id: number) => {
  const question = questions[(currentQuestion - 1) % totalQuestions];

  setAnsweredQuestions((prev) =>
    prev.includes(currentQuestion) ? prev : [...prev, currentQuestion]
  );

  // Update or insert the selected answer locally
  setSelectedAnswers((prev) => {
    const existing = prev.find(
      (a) => a.evaluation_sheet_id === question.id
    );
    if (existing) {
      return prev.map((a) =>
        a.evaluation_sheet_id === question.id
          ? { ...a, choice_id: choiceId }
          : a
      );
    }
    return [...prev, { evaluation_sheet_id: question.id, choice_id: choiceId }];
  });

  // ✅ Call backend endpoint to save answer immediately
  try {
    const res = await fetch(
      `http://127.0.0.1:8000/api/transactions/${examId}/attempts/${attemptId}/answers/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer dfsfsdfsdfsdf`, // if JWT is used
        },
        body: JSON.stringify({
          questionId: question.id,
          selectedOption: choiceId,
        }),
      }
    );

    if (!res.ok) {
      console.error("Failed to save answer:", await res.text());
    } else {
      const data = await res.json();
      console.log("Answer saved:", data);
    }
  } catch (err) {
    console.error("Error saving answer:", err);
  }
};


const handleSubmitExam = async () => {
  setIsSubmitting(true);
  try {
    const response = await fetch(`http://localhost:8000/api/transactions/${examId}/attempts/${attemptId}/submit/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      // Add any required data in body if needed
    });
    
    if (response.ok) {
      // Handle success - navigate to results page, show success message, etc.
      console.log('Exam submitted successfully');
      
    } else {
      // Handle error
      console.error('Submission failed');
    }
  } catch (error) {
    console.error('Error submitting exam:', error);
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <>
      <AppHeaderSimple />
      <CustomContainer>
        <MainContainer className="w-full">
          <ComponentCard
            title="Student Information"
            className="bg-teal-50"
            collapsible
          >
            <div className="grid grid-cols-3">
              <Label htmlFor="FullName">Full Name: Alice John</Label>
              <Label htmlFor="Age">Student Age: 17</Label>
              <Label htmlFor="ID">ID Number: ID7968</Label>
              <Label htmlFor="Sex">Sex: Female</Label>
               <button onClick={handleStartExam}>Start Exam</button>
            </div>
          </ComponentCard>

          {/* ✅ Render question only when loaded */}
{questions.length > 0 && (
  isFinished ? (
    <ExamSummary
  totalQuestions={totalQuestions}
  answeredQuestions={answeredQuestions}
  currentQuestion={currentQuestion}
  onQuestionClick={(qIndex) => {
    setCurrentQuestion(qIndex);
    setIsFinished(false);
  }}
  onSubmitExam={handleSubmitExam} // 👈 ADD THIS
  isSubmitting={isSubmitting} // 👈 ADD THIS
/>
  ) : (
    <QuestionContainer
      questionNumber={currentQuestion}
      totalQuestions={totalQuestions}
      questionText={questions[(currentQuestion - 1) % totalQuestions].text}
      options={questions[(currentQuestion - 1) % totalQuestions].options}
      isFlagged={flaggedQuestions.includes(currentQuestion)}
      onFlag={toggleFlag}
      onPrev={() => setCurrentQuestion((q) => Math.max(1, q - 1))}
      onNext={() => setCurrentQuestion((q) => Math.min(totalQuestions, q + 1))}
      onAnswer={(choiceId) => handleAnswer(choiceId, questions[(currentQuestion - 1) % totalQuestions].id)}
      onFinish={() => setIsFinished(true)}   
    />
  )
)}

        </MainContainer>

        <ComponentCard
          title="Exam Overview"
          className="w-full md:w-1/5 mt-4 md:mt-0"
        >
          <div className="flex h-screen">
            <ExamOverview
              totalQuestions={totalQuestions}
              currentQuestion={currentQuestion}
              answeredQuestions={answeredQuestions}
              flaggedQuestions={flaggedQuestions}
              onQuestionClick={(num) =>{
              setCurrentQuestion(num)
              isFinished && setIsFinished(false)
              } 
            }
            />
          </div>
        </ComponentCard>
       
      </CustomContainer>
    </>
  );
}

export default ExamPage;
