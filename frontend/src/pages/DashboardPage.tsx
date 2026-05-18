export default function DashboardPage() {
  return (
    <div className="p-10 bg-slate-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2>Total Leads</h2>
          <p className="text-3xl font-bold mt-4">248</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2>Qualified</h2>
          <p className="text-3xl font-bold mt-4">87</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2>Contacted</h2>
          <p className="text-3xl font-bold mt-4">64</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2>Lost</h2>
          <p className="text-3xl font-bold mt-4">23</p>
        </div>
      </div>
    </div>
  );
}