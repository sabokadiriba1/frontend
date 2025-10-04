// pages/ExamResult.tsx

import DetailedResultCard from "../../components/common/ExamResult/DetailedResultCard";
import ResultSummaryCard from "../../components/common/ExamResult/ResultSummaryCard";
import StudentInfoCard from "../../components/common/ExamResult/StudentInfoCard";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";

export default function ExamResult() {
  return (
    <>
      <PageMeta
        title="Exam Results | Your App Name"
        description="View your exam results and performance analysis"
      />
      <PageBreadcrumb pageTitle="Exam Results" />
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <h3 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-7">
          Exam Results
        </h3>
        <div className="space-y-6">
          <StudentInfoCard />
          <ResultSummaryCard />
          <DetailedResultCard />
        </div>
      </div>
    </>
  );
}