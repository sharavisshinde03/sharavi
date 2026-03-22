"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AuditPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      const { data, error } = await supabase
        .from("query_logs")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error) {
        setLogs(data || []);
      }

      setLoading(false);
    };

    fetchLogs();
  }, []);

  if (loading) {
    return <div className="p-6">Loading logs...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">
        Voice Query Logs
      </h1>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-3 text-left">Student</th>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Query</th>
              <th className="p-3 text-left">Response</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Time</th>
            </tr>
          </thead>

          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium">
                  {log.student_name}
                </td>

                <td className="p-3">
                  {log.student_id}
                </td>

                <td className="p-3 max-w-xs truncate">
                  {log.query}
                </td>

                <td className="p-3 max-w-xs truncate">
                  {log.response}
                </td>

                <td className="p-3">
                  <span
                    className={`px-2 py-1 text-xs rounded ${
                      log.status === "success"
                        ? "bg-green-100 text-green-600"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {log.status}
                  </span>
                </td>

                <td className="p-3 text-xs text-gray-400">
                  {new Date(log.created_at).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {logs.length === 0 && (
          <div className="p-6 text-center text-gray-500">
            No logs found
          </div>
        )}
      </div>
    </div>
  );
}