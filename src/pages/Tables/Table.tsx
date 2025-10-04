import React, { useState, useEffect } from "react";

interface Column {
  key: string;
  label: string;
}

interface TableProps {
  columns: Column[];
  data: Record<string, any>[];
  onEdit?: (row: Record<string, any>) => void;
}

const Table: React.FC<TableProps> = ({ columns, data, onEdit }) => {
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const allSelected = selectedRows.length === data.length && data.length > 0;

  // When header checkbox is clicked
  const handleSelectAll = () => {
    if (allSelected) {
      setSelectedRows([]);
    } else {
      setSelectedRows(data.map((_, index) => index.toString()));
    }
  };

  // When individual row checkbox is clicked
  const handleSelectRow = (index: number) => {
    const id = index.toString();
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  // Auto-update header select if all rows are manually toggled
  useEffect(() => {
    if (selectedRows.length === data.length) {
      // already all selected
    }
  }, [selectedRows, data.length]);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300 dark:border-gray-700">
        <thead className="bg-gray-100 dark:bg-gray-800">
          <tr>
            <th className="p-2 border-b border-gray-300 dark:border-gray-700">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={handleSelectAll}
              />
            </th>
            {columns.map((col) => (
              <th
                key={col.key}
                className="p-2 text-left border-b border-gray-300 dark:border-gray-700"
              >
                {col.label}
              </th>
            ))}
            {onEdit && (
              <th className="p-2 border-b border-gray-300 dark:border-gray-700">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => {
            const isSelected = selectedRows.includes(index.toString());
            return (
              <tr
                key={index}
                className={`hover:bg-gray-50 dark:hover:bg-gray-700 ${
                  isSelected ? "bg-blue-50 dark:bg-blue-900" : ""
                }`}
              >
                <td className="p-2 border-b border-gray-300 dark:border-gray-700">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => handleSelectRow(index)}
                  />
                </td>
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className="p-2 border-b border-gray-300 dark:border-gray-700"
                  >
                    {row[col.key]}
                  </td>
                ))}
                {onEdit && (
                  <td className="p-2 border-b border-gray-300 dark:border-gray-700">
                    <button
                      onClick={() => onEdit(row)}
                      className="px-2 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                      Edit
                    </button>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
