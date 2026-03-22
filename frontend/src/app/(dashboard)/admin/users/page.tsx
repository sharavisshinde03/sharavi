import { supabase } from "@/lib/supabase";

export default async function UsersPage() {
  const { data } = await supabase
    .from("query_logs")
    .select("student_name, student_id");

  // remove duplicates
  const uniqueUsers = Array.from(
    new Map(
      data.map((u) => [u.student_id, u])
    ).values()
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">
        Students
      </h1>

      <div className="bg-white rounded-xl shadow p-4">
        {uniqueUsers.map((user) => (
          <div key={user.student_id} className="border-b py-2">
            <p className="font-medium">{user.student_name}</p>
            <p className="text-sm text-gray-500">
              {user.student_id}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}