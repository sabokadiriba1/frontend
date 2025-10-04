import { Column } from "../pages/Tables/AdvancedTable";

function filterData<T>(
  data: T[],
  columns: Column<T>[],
  filters: Partial<Record<keyof T, string>>
): T[] {
  return data.filter((row) =>
    columns.every((col) => {
      if (!col.filterable) return true;
      const filterValue = filters[col.key];
      if (!filterValue) return true;
      return String(row[col.key] ?? "")
        .toLowerCase()
        .includes(filterValue.toLowerCase());
    })
  );
}
export default filterData