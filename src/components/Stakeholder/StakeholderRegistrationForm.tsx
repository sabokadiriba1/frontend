import React from 'react'
import PageBreadcrumb from '../common/PageBreadCrumb'
import Form from '../form/Form'
import Label from '../form/Label'
import Input from '../form/input/InputField'
import Select from '../form/Select'
import DatePicker from '../form/date-picker'
import Button from '../ui/button/Button'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import PageMeta from '../common/PageMeta'
import { EnvelopeIcon } from '../../icons'
import { InitStakeholder } from '../../Models/InitStakeholder'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuthenticatedFetch } from '../../hooks/useAuthenticatedFetch'
export default function StakeholderRegistrationForm({
  onSuccess,
  onClose,
}: {
  onSuccess: () => void;
  onClose: () => void;
})  {
const navigate = useNavigate();
const { post, isLoading } = useAuthenticatedFetch();
  const queryClient = useQueryClient();
const cached = queryClient.getQueryData(["stakeholderInit"]) as InitStakeholder | undefined;
  const [formData, setFormData] = useState({
    titleId: null,
    firstName: "",
    secondName: "",
    thirdName: "",
    businessType: "",
    startDate: new Date().toISOString(), // ISO string
    stakeholderUnitId: null,
    parentId: null,
    branchId: 1,
    departmentId: 1,
    positionId: 1,
    languageId: 0,
    type: 1,
  });

  // Dummy options — replace with real data from backend if needed
const titleOptions = [
  { value: "1", label: "Mr." },
  { value: "2", label: "Mrs." },
  { value: "3", label: "Dr." },
];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value === "" ? null : isNaN(Number(value)) ? value : Number(value),
    }));
  };

// Make sure you define branchOptions before using it
const branchOptions = cached?.branchs?.map(branch => ({
  value: branch.id,
  label: branch.name
})) || [];
const departmentOptions = cached?.departments.map(dept=>({
  value:dept.id,
  label:dept.name
})) ||  [];

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const payload = { ...formData };

  const result = await post("https://localhost:7101/api/Stakeholder/Create", payload, "Stakeholder created!");
  if (result) {
    onSuccess(); // show toast + close modal
  }
};
  // const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();

  //   const payload = {
  //     ...formData,
  //     createdOn: new Date().toISOString(),
  //     lastModified: new Date().toISOString(),
  //   };
   
  //   try {
  //     const token =localStorage.getItem("token")
  //     const response = await fetch("https://localhost:7101/api/Stakeholder/Create", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         "Authorization": `Bearer ${token}`, 
  //       },
  //       body: JSON.stringify(payload),
  //     });

  //     if (!response.ok) throw new Error("Failed to register stakeholder");

  //     const result = await response.json();
  //     console.log("Success:", result);
  //     navigate("/"); // or redirect to a success page
  //   } catch (error) {
  //     console.error("Submission error:", error);
  //   }
  // };
   return (
    <div>
      <PageMeta
        title="Stakeholder Registrations"
        description="Stakeholder Registrations"
      />
      <PageBreadcrumb pageTitle="Stakeholder" />
      <div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        <div className="mx-auto w-full">
          <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
            Card Title Here
          </h3>

           <Form onSubmit={handleSubmit} className="space-y-6">
      

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <div>
            <Label htmlFor="firstName">First Name</Label>
            <Input
              name="firstName"
              placeholder="First name"
              value={formData.firstName}
              onChange={handleChange}
              
            />
          </div>
          <div>
            <Label htmlFor="secondName">Second Name</Label>
            <Input
              name="secondName"
              placeholder="Second name"
              value={formData.secondName}
              onChange={handleChange}
              
            />
          </div>
          <div>
            <Label htmlFor="thirdName">Third Name</Label>
            <Input
              name="thirdName"
              placeholder="Third name"
              value={formData.thirdName}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label htmlFor="businessType">Business Type</Label>
            <Input
              name="businessType"
              placeholder="e.g., Manufacturing"
              value={formData.businessType}
              onChange={handleChange}
              
            />
          </div>
        
         
         <div>
          <Label>Branch</Label>
          <Select
            options={branchOptions}
            placeholder="Select Branch"
            onChange={(val) => handleSelectChange("branchId", val)}
          />
        </div>

          <div>
            <Label htmlFor="departmentId">Department ID</Label>
            <Select
            options={departmentOptions}
            placeholder="Select Dept`t"
            onChange={(val) => handleSelectChange("departmentId", val)}
          />
          </div>
          <div>
            <Label htmlFor="positionId">Position ID</Label>
            <Input
              name="positionId"
              type="number"
              value={formData.positionId}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label htmlFor="languageId">Language ID</Label>
            <Input
              name="languageId"
              type="number"
              value={formData.languageId}
              onChange={handleChange}
            />
          </div>
           <div>
          <Label>Email</Label>
          <div className="relative">
            <Input
              placeholder="info@gmail.com"
              type="text"
              className="pl-[62px]"
            />
            <span className="absolute left-0 top-1/2 -translate-y-1/2 border-r border-gray-200 px-3.5 py-3 text-gray-500 dark:border-gray-800 dark:text-gray-400">
              <EnvelopeIcon className="size-6" />
            </span>
          </div>
        </div>
        </div>

        <div>
          <Button className="w-full">
            Register
          </Button>
        </div>
      </Form>
        </div>
      </div>
    </div>
  
  );
}