import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import PageMeta from "../../components/common/PageMeta";

import { AdvancedTable } from "../Tables/AdvancedTable";
import { Column } from "../Tables/AdvancedTable";
import { useState } from "react";
import TableActionBar from "../Tables/TableactionBar";
import TableFilterBar from "../Tables/TableFilterBar";
import { Link } from "react-router";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { StakeholderDto } from "../../Models/StakeholderDto";
import { InitStakeholder } from "../../Models/InitStakeholder";
import { useModal } from "../../hooks/useModal";
import Label from "../../components/form/Label";
import Input from "../../components/form/input/InputField";
import Button from "../../components/ui/button/Button";
import { Modal } from "../../components/ui/modal";
import StakeholderRegistrationForm from "../../components/Stakeholder/StakeholderRegistrationForm";
import { toast } from "react-toastify";
import ActionMenu from "../../components/common/ActionMenu";
import filterData from "../../hooks/filterData";
import ItemRegistrationForm from "../../components/Stakeholder/ItemRegistrationForm";
import DetailLayout from "../../layout/DetailLayout";
import { ChevronLeftIcon,PlusIcon } from "../../icons";
import AdvancedPageBreadcrumb from "../../components/common/AdvancedPageBreadcrumb";


 export default function Stakeholder() {
  const queryClient = useQueryClient();

  const { isOpen, openModal, closeModal } = useModal();
   const handleSave = () => {
     // Handle save logic here
     console.log("Saving changes...");
     closeModal();
   };
   
     const [isEditOpen, setIsEditOpen] = useState(false);
   const [isDeleteOpen, setIsDeleteOpen] = useState(false);
   const [selectedId, setSelectedId] = useState<number | null>(null);
   
   const openEditModal = (id: number) => {
     setSelectedId(id);
     setIsEditOpen(true);
   };
   
   const openDeleteModal = (id: number) => {
     setSelectedId(id);
     setIsDeleteOpen(true);
   };
   
   const closeModals = () => {
     setSelectedId(null);
     setIsEditOpen(false);
     setIsDeleteOpen(false);
   };
   
  const initStakeholderData = async ():Promise<InitStakeholder>=>{
  const response= await fetch("https://localhost:7101/api/Stakeholder/stakeholder_initialization")
  const result=  await response.json();
  return result.data;
}
  const { data, isLoading } = useQuery({
  queryKey: ["stakeholderInit"],
  queryFn: initStakeholderData,
  staleTime: 1000 * 60 * 5, // 5 minutes
  refetchOnWindowFocus: false,
});
const stakeholders = data?.stakeholders ?? [];

const departments = data?.departments ?? [];
const positions = data?.positions ?? [];
const branchs = data?.branchs ?? [];
//   type Person = {
//   id: number;
//   name: string;
//   email: string;
//   age: number;
// };
// const data: Person[] = [
//   { id: 1, name: "Saboka", email: "saboka@example.com", age: 35 },
//   { id: 2, name: "Bekele", email: "bekele@example.com", age: 28 },
//   { id: 3, name: "Helen", email: "helen@example.com", age: 42 },
//   { id: 4, name: "Abebe", email: "abebe@example.com", age: 31 },
//   { id: 5, name: "Mariam", email: "mariam@example.com", age: 27 },
//   { id: 6, name: "Daniel", email: "daniel@example.com", age: 45 },
//   { id: 7, name: "Saba", email: "saba@example.com", age: 29 },
//   { id: 8, name: "Tadesse", email: "tadesse@example.com", age: 33 },
//   { id: 9, name: "Lily", email: "lily@example.com", age: 26 },
//   { id: 10, name: "Mikael", email: "mikael@example.com", age: 38 },
//   { id: 11, name: "Sara", email: "sara@example.com", age: 24 },
//   { id: 12, name: "John", email: "john@example.com", age: 30 },
//   { id: 13, name: "Abiy", email: "abiy@example.com", age: 50 },
//   { id: 14, name: "Selam", email: "selam@example.com", age: 36 },
//   { id: 15, name: "Bereket", email: "bereket@example.com", age: 28 },
//   { id: 16, name: "Tigist", email: "tigist@example.com", age: 41 },
//   { id: 17, name: "Michael", email: "michael@example.com", age: 32 },
//   { id: 18, name: "Nadia", email: "nadia@example.com", age: 29 },
//   { id: 19, name: "Eleni", email: "eleni@example.com", age: 27 },
//   { id: 20, name: "Yonas", email: "yonas@example.com", age: 34 },
//   { id: 21, name: "Mulu", email: "mulu@example.com", age: 39 },
// ];


// const columns: Column<Person>[] = [
//   { key: "name" as keyof Person, label: "Name", sortable: true },
//   { key: "email" as keyof Person, label: "Email", sortable: true },
//   { key: "age" as keyof Person, label: "Age", sortable: true },
//    { key: "sex" as keyof Person, label: "ex", sortable: true },
// ];
const columns: Column<StakeholderDto>[] = [
  { key: "id" as keyof StakeholderDto, label: "Id", sortable: true },
  {
      key: "actions" as keyof StakeholderDto,
      label: "Actions",
      render: (row) => (
        <ActionMenu
          id={row.id}
          onEdit={openEditModal}
          onDelete={openDeleteModal}
        />
      ),
    },
  { key: "businessType" as keyof StakeholderDto, label: "BusinessType", sortable: true,filterable:true },
  { key: "firstName" as keyof StakeholderDto, label: "First Name", sortable: true },
  { key: "lastName" as keyof StakeholderDto, label: "Last Name", sortable: true },
  { key: "startDate" as keyof StakeholderDto, label: "Start date", sortable: true },
  { key: "createdOn" as keyof StakeholderDto, label: "Created On", sortable: true },
  { key: "lastModified" as keyof StakeholderDto, label: "Last Modified", sortable: true },
  { key: "branchId" as keyof StakeholderDto, label: "branch Id", sortable: true },
  { key: "departmentId" as keyof StakeholderDto, label: "departmentid", sortable: true },
  { key: "positionId" as keyof StakeholderDto, label: "positionId", sortable: true },
];
const [filters, setFilters] = useState<Partial<Record<keyof StakeholderDto, string>>>({});

const filteredData = filterData(stakeholders, columns, filters);

  return (
    <>
      <PageMeta
        title="Stakeholder Registrations"
        description="Stakeholder Registrations"
      />

<AdvancedPageBreadcrumb
  pageTitle="Stakeholder" pageStatus="Submitted" 
  statusColor="text-green-700 bg-green-100 dark:bg-red-500/20 dark:text-green-300"
  mainActions={[
    { label: "Create", onClick: () => {alert("save clicked")}, icon: <PlusIcon className="w-4 h-4" /> },
    { label: "Edit", onClick: () => {openEditModal(1)}, icon: <PlusIcon className="w-4 h-4" /> },
    { label: "Print", onClick: () => {}, icon: <PlusIcon className="w-4 h-4" /> },
  ]}
  extraActions={[
    { label: "Delete", onClick: () => {}, icon: <PlusIcon className="w-4 h-4" /> },
    { label: "Export", onClick: () => {}, icon: <PlusIcon className="w-4 h-4" /> },
    { label: "Email", onClick: () => {}, icon: <PlusIcon className="w-4 h-4" /> },
  ]}
/>
    <div className="space-y-6">
        <ComponentCard title="gvdfgd" collapsible defaultCollapsed>        
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div className="w-full md:w-2/3 flex justify-items-start">
            <TableFilterBar<StakeholderDto>
              columns={columns.filter(col=>col.filterable)}
              onFilterApply={setFilters}
            />
          </div>        
        </div>
         
         <AdvancedTable data={filteredData} columns={columns} pageSize={10} loading={false} onDelete={openDeleteModal} onEdit={openEditModal} />
         <Link
          to="/stakeholder/detail"
          className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
        >
          <ChevronLeftIcon className="size-5" />
          Detail
        </Link>
         <Link
          to="/accounting/journal-entry"
          className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
        >
          <ChevronLeftIcon className="size-5" />
          journal-entry
        </Link>
          <Link
          to="/stakeholder/exam"
          className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
        >
          <ChevronLeftIcon className="size-5" />
          ExamPage
        </Link>
        </ComponentCard>
        
      
      </div>
      <Modal isFullscreen={true} isOpen={isOpen} onClose={closeModal}   className="max-w-[1000px] m-4">
        <div className="no-scrollbar relative w-full max-w-[1000px] overflow-y-auto rounded-3xl bg-white p-4 dark:bg-gray-900 lg:p-11">
          <div className="px-2 pr-14">
            <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">
              Edit Personal Information
            </h4>
            <p className="mb-6 text-sm text-gray-500 dark:text-gray-400 lg:mb-7">
              Update your details to keep your profile up-to-date.
            </p>
          </div>
          <StakeholderRegistrationForm
            onSuccess={() => {  
              queryClient.invalidateQueries({ queryKey: ["stakeholderInit"] });
              closeModal();
              // optionally: refetch stakeholder list or call props.onRefresh()
            }}
            onClose={closeModal}
          />
        </div>
      </Modal>
      {/* Edit Modal */}
      <Modal isFullscreen={true} isOpen={isEditOpen} onClose={closeModals} className="max-w-[1000px] m-4">
        <div className="rounded-3xl bg-white dark:bg-gray-900 p-4 lg:p-11">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Edit Stakeholder</h2>
          <StakeholderRegistrationForm
            onSuccess={() => {  
              queryClient.invalidateQueries({ queryKey: ["stakeholderInit"] });
              closeModal();
              // optionally: refetch stakeholder list or call props.onRefresh()
            }}
            onClose={closeModal}
          />
           <div className="flex justify-end gap-3">
           
             <Button size="sm" variant="outline" onClick={closeModals}>
                Close
              </Button>
            <Button
              size="sm"
              onClick={async () => {
                if (selectedId !== null) {
                  // await deleteStakeholder(selectedId);
                  closeModals();
                  // refetch if needed
                }
              }}
              className="btn bg-info-900 text-white"
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Modal */}
      <Modal isFullscreen={true} isOpen={isDeleteOpen} onClose={closeModals}>
        <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl max-w-md mx-auto">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Confirm Deletion
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
            Are you sure you want to delete this stakeholder?
          </p>
          <div className="flex justify-end gap-3">
           
             <Button size="sm" variant="outline" onClick={closeModals}>
                Close
              </Button>
            <Button
              size="sm"
              onClick={async () => {
                if (selectedId !== null) {
                  // await deleteStakeholder(selectedId);
                  closeModals();
                  // refetch if needed
                }
              }}
              className="btn bg-red-900 text-white"
            >
              Save
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
