import React from "react";

interface PaperPrintLayoutProps {
  header: React.ReactNode;
  meta: React.ReactNode;
  content: React.ReactNode;
  footer?: React.ReactNode;
}

const PaperPrintLayout: React.FC<PaperPrintLayoutProps> = ({
  header,
  meta,
  content,
  footer,
}) => {
  return (
    <div className="max-w-4xl mx-auto bg-white text-black p-8 border border-gray-300 text-sm print:shadow-none print:border-none print:p-0 print:max-w-full">
      {/* Header */}
      <div className="text-center mb-6">
        {header}
      </div>

      {/* Meta Info */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {meta}
      </div>

      {/* Main Table Content */}
      <div className="mb-8">
        {content}
      </div>

      {/* Footer (Signatures) */}
      {footer && (
        <div className="mt-12">
          {footer}
        </div>
      )}
    </div>
  );
};

export default PaperPrintLayout;
