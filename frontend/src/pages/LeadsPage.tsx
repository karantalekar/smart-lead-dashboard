import { useEffect, useState } from "react";
import axios from "axios";

interface Lead {
  _id: string;
  name: string;
  email: string;
  status: string;
  source: string;
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    const response = await axios.get("http://localhost:5000/api/leads");
    setLeads(response.data);
  };

  return (
    <div className="p-10 bg-slate-100 min-h-screen">
      <div className="flex justify-between mb-6">
        <h1 className="text-4xl font-bold">Leads</h1>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <table className="w-full">
          <thead>
            <tr className="text-left border-b">
              <th className="py-3">Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Source</th>
            </tr>
          </thead>

          <tbody>
            {leads.map((lead) => (
              <tr key={lead._id} className="border-b">
                <td className="py-4">{lead.name}</td>
                <td>{lead.email}</td>
                <td>{lead.status}</td>
                <td>{lead.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}