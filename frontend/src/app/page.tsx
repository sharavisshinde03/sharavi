"use client";

import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

export default function Dashboard() {

  // ✅ DATA should be OUTSIDE return
  const logs = [
    {
      student_name: "jane",
      student_id: "12345",
      query: "I want an attendance exemption for today and yesterday because I was sick",
      response: "Please request leave",
      status: "pending",
    },
    {
      student_name: "Marlowe",
      student_id: "245678",
      query: "I want an attendance exemption for today and yesterday because I was sick",
      response: "Leave Approved",
      status: "exempted",
    },
    {
      student_name: "Sarah",
      student_id: "345678",
      query: "Please check my yesterday's transaction as I can't see the fees paid",
      response:"Paid fees Successfully",
      status: "Payment Verified",
    },
  ];

  return (
    <div className="flex h-screen bg-gray-100">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        <Header />

        {/* CONTENT */}
        <main className="p-6 overflow-y-auto">

          <h1 className="text-2xl font-bold mb-6">
            Academic Service Center
          </h1>

          {/* TABLE */}
          <div className="bg-white rounded-xl shadow p-4">
            <h2 className="text-lg font-semibold mb-4">
              Voice Bot Queries
            </h2>

            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b text-gray-500">
                  <th className="py-2">Name</th>
                  <th>ID</th>
                  <th>Query</th>
                  <th>Response</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {logs.map((log, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">

                    <td className="py-2 font-medium">
                      {log.student_name}
                    </td>

                    <td>{log.student_id}</td>

                    <td>{log.query}</td>

                    <td className="text-gray-600">
                      {log.response}
                    </td>

                    <td>
                      <span
  className={`px-2 py-1 rounded text-xs font-medium ${
    log.status === "verified"
      ? "bg-green-100 text-green-600"
      : log.status === "exempted"
      ? "bg-blue-100 text-blue-600"
      : log.status === "payment verified"
      ? "bg-green-100 text-green-600"
      : "bg-red-100 text-red-600"
  }`}
>
  {log.status.toUpperCase()}
</span>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </main>

      </div>
    </div>
  );
}