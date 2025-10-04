import { ChevronRightIcon } from "@heroicons/react/20/solid";

interface DocumentBreadcrumbProps {
  path: string[]; // Example: ["Accounting", "Payment Entry", "ACC-PAY-2024-00005"]
}

const DocumentBreadcrumb: React.FC<DocumentBreadcrumbProps> = ({ path }) => {
  return (
    <nav className="flex items-center text-sm text-gray-500 dark:text-gray-400">
      {path.map((segment, index) => (
        <span key={index} className="flex items-center">
          {index > 0 && (
            <ChevronRightIcon className="w-4 h-4 mx-1 text-gray-400 dark:text-gray-600" />
          )}
          <span className={index === path.length - 1 ? "font-medium text-gray-800 dark:text-white" : ""}>
            {segment}
          </span>
        </span>
      ))}
    </nav>
  );
};

export default DocumentBreadcrumb;
