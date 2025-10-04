export default function Pagination({
  currentPage,
  pageCount,
  onPageChange,
  maxPagesToShow = 5,
}: {
  currentPage: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  maxPagesToShow?: number;
}) {
  if (pageCount <= 1) return null;

  // Calculate start and end page numbers for pagination buttons
  let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
  let endPage = startPage + maxPagesToShow - 1;

  if (endPage > pageCount) {
    endPage = pageCount;
    startPage = Math.max(1, endPage - maxPagesToShow + 1);
  }

  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
    <nav aria-label="Pagination" className="flex items-center gap-2">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="rounded border border-gray-300 px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600"
      >
        Previous
      </button>

      {pageNumbers.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`rounded border px-3 py-1 dark:border-gray-600 ${
            page === currentPage
              ? "border-brand-500 bg-brand-500 text-white dark:bg-brand-600"
              : "border-gray-300 text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(Math.min(pageCount, currentPage + 1))}
        disabled={currentPage === pageCount}
        className="rounded border border-gray-300 px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600"
      >
        Next
      </button>
    </nav>
  );
}
