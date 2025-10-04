import React from "react";
import Table from "../Tables/Table";

const columns = [
  { key: "id", label: "ID" },
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
];

const data = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com" },
  { id: 2, name: "Bob Smith", email: "bob@example.com" },
  { id: 3, name: "Charlie Brown", email: "charlie@example.com" },
];

const UserPage = () => {
  const handleEdit = (row: Record<string, any>) => {
    alert(`Editing user: ${row.name} (ID: ${row.id})`);
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">User Table</h1>
      <Table columns={columns} data={data} onEdit={handleEdit} />
    </div>
  );
};

export default UserPage;
