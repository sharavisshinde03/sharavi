"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Dashboard() {
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    const fetchLogs = async () => {
      const { data } = await supabase
        .from("query_logs")
        .select("*")
        .order("created_at", { ascending: false });

      setLogs(data || []);
    };

    fetchLogs();
  }, []);

  const totalQueries = logs.length;
  const totalStudents = new Set(logs.map(l => l.student_id)).size;
  const successLogs = logs.filter(l => l.status === "success").length;

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <input
          placeholder="Search..."
          className="w-[350px] px-4 py-2 rounded-lg border bg-white"
        />

        <div className="flex items-center gap-4">
          <button className="bg-gradient-to-r from-purple-500 to-purple-700 text-white px-4 py-2 rounded-lg">
            🤖 AI Manager
          </button>

          <span className="text-sm text-green-600">
            ● System: Optimal
          </span>

          <div className="w-9 h-9 rounded-full bg-purple-700 text-white flex items-center justify-center">
            A
          </div>
        </div>
      </div>

      {/* TITLE */}
      <h1 className="text-2xl font-semibold mb-6">
        Command Center Overview
      </h1>

      {/* CARDS */}
      <div className="grid grid-cols-4 gap-4 mb-6">

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500">Active AI Agents</p>
          <h2 className="text-2xl font-bold">{totalQueries}</h2>
          <span className="text-xs text-blue-500">+ live</span>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500">Running Automations</p>
          <h2 className="text-2xl font-bold">{totalQueries * 2}</h2>
          <span className="text-xs text-purple-500">Stable</span>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500">Total Students</p>
          <h2 className="text-2xl font-bold">{totalStudents}</h2>
          <span className="text-xs text-orange-500">Active</span>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500">System Health</p>
          <h2 className="text-2xl font-bold">
            {totalQueries > 0 ? "99.9%" : "0%"}
          </h2>
          <span className="text-xs text-green-500">Excellent</span>
        </div>

      </div>

      {/* LIVE ACTIVITY + SYSTEM */}
      <div className="grid grid-cols-2 gap-4">

        {/* LIVE ACTIVITY */}
        <div className="bg-white p-4 rounded-xl shadow">
          <div className="flex justify-between mb-4">
            <h2 className="font-semibold">Live Agent Activity</h2>
          </div>

          {logs.slice(0, 3).map((log) => (
            <div
              key={log.id}
              className="flex justify-between items-center mb-3"
            >
              <div>
                <p className="font-medium">{log.student_name}</p>
                <p className="text-sm text-gray-500">
                  {log.query}
                </p>
              </div>

              <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-600">
                {log.status}
              </span>
            </div>
          ))}

          {logs.length === 0 && (
            <p className="text-sm text-gray-400">
              No activity yet
            </p>
          )}
        </div>

        {/* SYSTEM ACTIVITY */}
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="font-semibold mb-4">
            System Activity
          </h2>

          {logs.slice(0, 3).map((log) => (
            <div key={log.id} className="mb-3">
              <p>{log.status}</p>
              <p className="text-xs text-gray-400">
                {new Date(log.created_at).toLocaleString()}
              </p>
            </div>
          ))}

          {logs.length === 0 && (
            <p className="text-sm text-gray-400">
              No system activity
            </p>
          )}
        </div>

      </div>

    </div>
  );
}