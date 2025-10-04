import React from 'react'
import CustomContainer from '../../components/common/CustomContainer'
import AsideContainer from '../../components/common/AsideContainer'
import MainContainer from '../../components/common/MainContainer'
import ComponentCard from '../../components/common/ComponentCard'
import { PlusIcon } from '../../icons'
import AdvancedPageBreadcrumb from '../../components/common/AdvancedPageBreadcrumb'
import Input from '../../components/form/input/InputField'
import SelectInputs from '../../components/form/form-elements/SelectInputs'
import Select from '../../components/form/Select'
import DefaultInputs from '../../components/form/form-elements/DefaultInputs'
import Label from '../../components/form/Label'

import UsersPage from '../OtherPage/UsersPage'

function JournalEntry() {
  return (
    <>
    <AdvancedPageBreadcrumb
  pageTitle="Stakeholder" pageStatus="Submitted" 
  statusColor="text-green-700 bg-green-100 dark:bg-red-500/20 dark:text-green-300"
  mainActions={[
   
    { label: "Edit", onClick: () => {}, icon: <PlusIcon className="w-4 h-4" /> },
    { label: "Print", onClick: () => {window.print()}, icon: <PlusIcon className="w-4 h-4" /> },
  ]}
  extraActions={[
    { label: "Delete", onClick: () => {}, icon: <PlusIcon className="w-4 h-4" /> },
    { label: "Export", onClick: () => {}, icon: <PlusIcon className="w-4 h-4" /> },
    { label: "Email", onClick: () => {}, icon: <PlusIcon className="w-4 h-4" /> },
  ]}
/>
  <CustomContainer >
        <MainContainer className='' >
             <div className="p-6 space-y-6 bg-white dark:bg-gray-900 rounded-lg shadow-md  mx-auto">
      {/* Top Form Fields */}
      <div className="grid grid-cols-2 gap-6 bg-gray-50 dark:bg-gray-800 p-6 rounded-md">
        {/* Left column */}
        <div className="space-y-4">
          <div>
          
            <Label htmlFor='entry-type' >  Entry Type <span className="text-red-500">*</span></Label>
          
            <Select options={[]} onChange={function (value: string): void {
                                      throw new Error('Function not implemented.')
                                  } } >
           </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Series <span className="text-red-500">*</span>
            </label>
            <select
              className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 py-2 px-3 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:text-gray-200"
              defaultValue="ACC-JV-.YYYY.-"
            >
              <option>ACC-JV-.YYYY.-</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Finance Book
            </label>
            <input
              type="text"
              className="mt-1 block w-full rounded-md border border-gray-200 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 py-2 px-3 text-gray-500 dark:text-gray-400 cursor-not-allowed"
              disabled
            />
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              From Template
            </label>
            <input
              type="text"
              className="mt-1 block w-full rounded-md border border-gray-200 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 py-2 px-3 text-gray-500 dark:text-gray-400 cursor-not-allowed"
              disabled
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Company <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value="Unico Plastics Inc."
              className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 py-2 px-3 bg-white dark:bg-gray-700 dark:text-gray-200"
              readOnly
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Posting Date <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value="04-15-2021"
              className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 py-2 px-3 bg-white dark:bg-gray-700 dark:text-gray-200"
              readOnly
            />
          </div>
        </div>
      </div>
      
      {/* Accounting Entries Table */}
      <div className="bg-white dark:bg-gray-800 rounded-md shadow border border-gray-200 dark:border-gray-700 p-4">
        <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">
          Accounting Entries
        </h2>

       <UsersPage />

        {/* Buttons */}
        <div className="mt-4 space-x-3">
          <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-gray-200">
            Add Multiple
          </button>

          <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-gray-200">
            Add Row
          </button>
        </div>
      </div>
    </div>
      <DefaultInputs />
        </MainContainer>
             <AsideContainer >
            <h1>hello</h1>
        </AsideContainer>
    </CustomContainer>
    </>
  
  )
}

export default JournalEntry