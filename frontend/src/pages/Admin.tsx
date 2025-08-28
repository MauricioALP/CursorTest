export default function Admin() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Admin Panel</h2>
      <p className="text-gray-600">Configure users, workflows, and capabilities. (Scaffold)</p>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="border rounded p-4">
          <h3 className="font-medium mb-2">Capabilities</h3>
          <ul className="list-disc pl-5 text-sm text-gray-700">
            <li>Analytics: Approver Group A</li>
            <li>AI: Approver Group B</li>
            <li>Power Platform: Approver Group C</li>
            <li>Data: Approver Group D</li>
          </ul>
        </div>
        <div className="border rounded p-4">
          <h3 className="font-medium mb-2">Users</h3>
          <p className="text-sm text-gray-700">Integrate with Azure AD for role assignments.</p>
        </div>
      </div>
    </div>
  )
}


