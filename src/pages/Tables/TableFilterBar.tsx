import { useState } from "react";
import Button from "../../components/ui/button/Button";

interface TableFilterBarProps<T> {
  columns: { key: keyof T; label: string }[];
  onFilterApply: (filters: Partial<Record<keyof T, string>>) => void;
}

const TableFilterBar = <T extends object>({
  columns,
  onFilterApply,
}: TableFilterBarProps<T>) => {
  const [filterState, setFilterState] = useState<Partial<Record<keyof T, string>>>({});

  const handleChange = (key: keyof T, value: string) => {
    setFilterState((prev) => ({ ...prev, [key]: value }));
  };

  const handleApply = () => {
    onFilterApply(filterState);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-4">
        {columns.map((column) => (
          <input
            key={String(column.key)}
            type="text"
            placeholder={`Filter by ${column.label}`}
            value={filterState[column.key] || ""}
            onChange={(e) => handleChange(column.key, e.target.value)}
            className="w-full md:w-40 rounded border px-3 py-2 text-sm dark:bg-gray-800 dark:text-white"
          />
          
        ))}
         <Button size="md" variant="outline" onClick={handleApply}>
            Apply Filters
          </Button>
      </div>

      {/* Apply Button */}
      <div>
       
      </div>
    </div>
  );
};

export default TableFilterBar;
