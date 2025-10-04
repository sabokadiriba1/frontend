import React, { useState, useMemo } from "react";
import Pagination from "./Pagination";
import ActionMenu from "../../components/common/ActionMenu";
import { Modal } from "../../components/ui/modal";
export interface Column<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  filterable?: boolean; 
  // Optional custom render function for cells
  render?: (row: T) => React.ReactNode;
}

interface AdvancedTableProps<T> {
  data: T[];
  columns: Column<T>[];
  pageSize?: number;
  className?: string;
  loading?: boolean;
  searchPlaceholder?: string;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export function AdvancedTable<T extends Record<string, any>>({
  data,
  columns,
  pageSize = 10,
  className = "",
  loading = false,
  searchPlaceholder = "Search...",
   onEdit,
  onDelete,
}: AdvancedTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  // Filtered data by search term
  const filteredData = useMemo(() => {
    if (!searchTerm) return data;
    const lowerTerm = searchTerm.toLowerCase();
    return data.filter((row) =>
      columns.some((col) => {
        const cellValue = String(row[col.key] ?? "").toLowerCase();
        return cellValue.includes(lowerTerm);
      })
    );
  }, [data, searchTerm, columns]);

  //Sorted data
  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (aVal == null) return 1;
      if (bVal == null) return -1;
      if (aVal === bVal) return 0;

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
      }
      // String comparison fallback
      return sortDirection === "asc"
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal));
    });
  }, [filteredData, sortKey, sortDirection]);

  // Pagination
  const pageCount = Math.ceil(sortedData.length / pageSize);
  const pagedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize]);

  const toggleSort = (key: keyof T) => {
    if (sortKey === key) {
      setSortDirection((dir) => (dir === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
    setCurrentPage(1);
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Search input */}
      <div className="flex justify-end">
        <input
        
          type="search"
          placeholder={searchPlaceholder}
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full max-w-xs rounded border  border-gray-300 px-3 py-2 shadow-sm focus:border-brand-500 focus:ring focus:ring-brand-200 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded border border-gray-200 dark:border-gray-700">
        <table className="min-w-full table-auto divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800 sticky top-0">
            <tr>
              
              {columns.map(({ key, label, sortable }) => (
                <th
                  key={String(key)}
                  onClick={() => sortable && toggleSort(key)}
                  className={`cursor-pointer select-none px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider text-gray-700 dark:text-gray-300 ${
                    sortable ? "hover:text-brand-600 dark:hover:text-brand-400" : ""
                  }`}
                >
                  <div className="flex items-center gap-1">
                    {label}
                    {sortable && sortKey === key && (
                      <svg
                        className={`h-3 w-3 ${
                          sortDirection === "asc" ? "rotate-180" : ""
                        } text-brand-600 dark:text-brand-400`}
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 15l7-7 7 7"
                        />
                      </svg>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {loading ? (
              // Loading skeleton rows
              Array(pageSize)
                .fill(null)
                .map((_, i) => (
                  <tr key={i} className="animate-pulse bg-gray-100 dark:bg-gray-700">
                    {columns.map((col) => (
                      <td key={String(col.key)} className="p-4">
                        <div className="h-4 rounded bg-gray-300 dark:bg-gray-600"></div>
                      </td>
                    ))}
                  </tr>
                ))
            ) : pagedData.length > 0 ? (
              pagedData.map((row, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  
                  {columns.map(({ key, render }) => (
                <td key={String(key)} className="relative whitespace-nowrap px-4 py-2 text-sm text-gray-700 dark:text-gray-300">
                  {key === "actions" ? (
                    <ActionMenu
                      id={row.id}
                      onEdit={onEdit}
                      onDelete={onDelete}
                    />
                  ) : render ? render(row) : String(row[key])}
                </td>
              ))}

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="px-4 py-4 text-center text-gray-500 dark:text-gray-400">
                  No data found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="mt-4 flex items-center justify-between  text-sm text-gray-600 dark:text-gray-400">
       <Pagination
        currentPage={currentPage}
        pageCount={pageCount}
        onPageChange={setCurrentPage}
        />
      </div>

    </div>
  )
}
