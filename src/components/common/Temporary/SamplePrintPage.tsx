import PaperPrintLayout from "./PaperPrintLayout";


export default function SamplePrintPage() {
  return (
    <PaperPrintLayout
      header={
        <>
          <img src="/logo.png" alt="Company Logo" className="h-12 mx-auto mb-4" />
          <h1 className="text-2xl font-semibold uppercase">Gate Pass</h1>
          <p className="text-sm text-gray-600">GP-2025-0001</p>
        </>
      }
      meta={
        <>
          <div>
            <p><strong>Requested By:</strong> John Doe</p>
            <p><strong>Department:</strong> IT</p>
            <p><strong>Date:</strong> 2025-08-07</p>
          </div>
          <div>
            <p><strong>Approved By:</strong> Jane Manager</p>
            <p><strong>Status:</strong> Approved</p>
            <p><strong>Type:</strong> Outgoing</p>
          </div>
        </>
      }
      content={
        <table className="w-full border border-black border-collapse text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-black px-2 py-1">#</th>
              <th className="border border-black px-2 py-1">Item</th>
              <th className="border border-black px-2 py-1">Description</th>
              <th className="border border-black px-2 py-1">Qty</th>
              <th className="border border-black px-2 py-1">Unit</th>
              <th className="border border-black px-2 py-1">Remarks</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2].map((i) => (
              <tr key={i}>
                <td className="border border-black px-2 py-1">{i}</td>
                <td className="border border-black px-2 py-1">Item {i}</td>
                <td className="border border-black px-2 py-1">Item description {i}</td>
                <td className="border border-black px-2 py-1">5</td>
                <td className="border border-black px-2 py-1">pcs</td>
                <td className="border border-black px-2 py-1">Urgent</td>
              </tr>
            ))}
          </tbody>
        </table>
      }
      footer={
        <div className="grid grid-cols-3 text-center gap-4">
          <div>
            <div className="border-t border-black pt-2">Requested By</div>
          </div>
          <div>
            <div className="border-t border-black pt-2">Approved By</div>
          </div>
          <div>
            <div className="border-t border-black pt-2">Security</div>
          </div>
        </div>
      }
    />
  );
}
