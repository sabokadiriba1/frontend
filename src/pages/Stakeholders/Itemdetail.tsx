import React from 'react'
import PageMeta from '../../components/common/PageMeta'
import DetailLayout from '../../layout/DetailLayout'
import ItemRegistrationForm from '../../components/Stakeholder/ItemRegistrationForm'
import PageBreadcrumb from '../../components/common/PageBreadCrumb'
import ComponentCard from '../../components/common/ComponentCard'
import AdvancedPageBreadcrumb from '../../components/common/AdvancedPageBreadcrumb'
import { PlusIcon } from '../../icons'
import { toast } from 'react-toastify'
import { playSound } from '../../hooks/playSound'
import showToast from '../../components/ui/toastService'
import TimesheetLayout from '../../components/common/timesheet'
import CustomContainer from '../../components/common/CustomContainer'
import AsideContainer from '../../components/common/AsideContainer'
import MainContainer from '../../components/common/MainContainer'
import ChartOfAccountsTree from '../../components/common/Temporary/Coa'
import SamplePrintPage from '../../components/common/Temporary/SamplePrintPage'


function Itemdetail() {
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
    { label: "Create", onClick: () => {showToast({ message: "Saved successfully!", variant: "error" })
,playSound('save')}, icon: <PlusIcon className="w-4 h-4" /> },
    { label: "Edit", onClick: () => {}, icon: <PlusIcon className="w-4 h-4" /> },
    { label: "Print", onClick: () => {window.print()}, icon: <PlusIcon className="w-4 h-4" /> },
  ]}
  extraActions={[
    { label: "Delete", onClick: () => {}, icon: <PlusIcon className="w-4 h-4" /> },
    { label: "Export", onClick: () => {}, icon: <PlusIcon className="w-4 h-4" /> },
    { label: "Email", onClick: () => {}, icon: <PlusIcon className="w-4 h-4" /> },
  ]}
/>

   <CustomContainer>
        <AsideContainer>
 <div className="space-y-6">
          <div>
            <div className="font-semibold mb-1">Comments</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">0</div>
          </div>

          <div>
            <div className="font-semibold mb-1">Assigned To</div>
            <button className="text-blue-600 dark:text-blue-400 hover:underline text-xs">Assign +</button>
          </div>

          <div>
            <div className="font-semibold mb-1">Attachments</div>
            <button className="text-blue-600 dark:text-blue-400 hover:underline text-xs">Attach File +</button>
          </div>

          <div>
            <div className="font-semibold mb-1">Tags</div>
            <button className="text-blue-600 dark:text-blue-400 hover:underline text-xs">Add a tag …</button>
          </div>

          <div>
            <div className="font-semibold mb-1">Reviews</div>
            <div className="text-xs text-gray-400">—</div>
          </div>

          <div>
            <div className="font-semibold mb-1">Shared With</div>
            <button className="flex items-center border rounded w-6 h-6 justify-center text-gray-400 dark:text-gray-200 border-gray-300 dark:border-gray-600 hover:text-gray-700 dark:hover:text-white">
              +
            </button>
          </div>

          <div className="text-xs text-gray-500 dark:text-gray-400 pt-6 space-y-1">
            <div><span className="font-semibold">You</span> edited this a minute ago</div>
            <div><span className="font-semibold">You</span> created this 3 minutes ago</div>
            <div>49.84MB (0%) used</div>
          </div>
        </div>
        </AsideContainer>
        {/* <MainContainer>
          <div id="print-section" className="min-h-[100vh] print:min-h-0">

     <SamplePrintPage />
        </div>
       
          <ChartOfAccountsTree />
    <div className="bg-blue-50 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-sm px-4 py-2 rounded mb-4">
          Submit this document to confirm
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="text-sm text-gray-600 dark:text-gray-300">Company</label>
            <input
              type="text"
              className="mt-1 w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded px-3 py-2 text-sm focus:outline-none focus:ring"
              defaultValue="Wayne Corp"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 dark:text-gray-300">Status</label>
            <div className="mt-1 text-sm font-semibold">Draft</div>
          </div>
          <div className="md:col-span-2">
            <label className="text-sm text-gray-600 dark:text-gray-300">Location</label>
            <input
              type="text"
              className="mt-1 w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 border-t border-gray-200 dark:border-gray-700 pt-4">
          <div>
            <label className="text-sm text-gray-600 dark:text-gray-300">Employee</label>
            <input
              type="text"
              className="mt-1 w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded px-3 py-2 text-sm"
              defaultValue="HR-EMP-00003"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 dark:text-gray-300">Start Date</label>
            <div className="mt-1 text-sm font-medium">07-04-2020</div>
          </div>
          <div>
            <label className="text-sm text-gray-600 dark:text-gray-300">Employee Name</label>
            <div className="mt-1 text-sm font-medium">Peter Parker</div>
          </div>
          <div>
            <label className="text-sm text-gray-600 dark:text-gray-300">End Date</label>
            <div className="mt-1 text-sm font-medium">15-04-2020</div>
          </div>
        </div>

        <div className="overflow-x-auto border-t border-gray-200 dark:border-gray-700 pt-4">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-700 text-left text-gray-600 dark:text-gray-200">
                <th className="px-3 py-2 font-medium">#</th>
                <th className="px-3 py-2 font-medium">Activity Type</th>
                <th className="px-3 py-2 font-medium">From Time</th>
                <th className="px-3 py-2 font-medium">Hrs</th>
                <th className="px-3 py-2 font-medium">Project</th>
                <th className="px-3 py-2 font-medium">Bill</th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  id: 1,
                  type: "Research",
                  time: "07-04-2020, 3:05 pm",
                  hrs: "4",
                  project: "Mobile Prototype Development",
                  bill: true,
                },
                {
                  id: 2,
                  type: "Proposal Writing",
                  time: "09-04-2020, 1:05 am",
                  hrs: "2",
                  project: "Mobile Prototype Development",
                  bill: true,
                },
                {
                  id: 3,
                  type: "Execution",
                  time: "15-04-2020, 12:06 pm",
                  hrs: "1.5",
                  project: "Mobile Prototype Development",
                  bill: true,
                },
              ].map((item) => (
                <tr key={item.id} className="border-t border-gray-200 dark:border-gray-600">
                  <td className="px-3 py-2">{item.id}</td>
                  <td className="px-3 py-2">{item.type}</td>
                  <td className="px-3 py-2">{item.time}</td>
                  <td className="px-3 py-2">{item.hrs}</td>
                  <td className="px-3 py-2">{item.project}</td>
                  <td className="px-3 py-2">
                    {item.bill && (
                      <span className="text-green-600 dark:text-green-400 font-semibold">✔</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </MainContainer> */}
      </CustomContainer>

     
      

 
    </>
  )
}

export default Itemdetail