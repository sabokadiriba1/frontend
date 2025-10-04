import React from "react";
import TreeItem from "../TreeItem";
import Button from "../../ui/button/Button";
import { chartOfAccountsData } from "./sampleData"; // Adjust path

const renderTree = (nodes: any[]) => {
  return nodes.map((node) => (
    <TreeItem
      key={node.id}
      label={node.label}
      amount={node.amount}
      actions={
        node.hasActions && (
          <>
            <Button variant="outline" size="sm">Edit</Button>
            <Button variant="outline" size="sm">Delete</Button>
            <Button variant="outline" size="sm">Add Child</Button>
            <Button variant="outline" size="sm">View Ledger</Button>
          </>
        )
      }
    >
      {node.children && renderTree(node.children)}
    </TreeItem>
  ));
};

const ChartOfAccountsTree = () => {
  return (
    <div className="p-6 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
      {renderTree(chartOfAccountsData)}
    </div>
  );
};

export default ChartOfAccountsTree;
