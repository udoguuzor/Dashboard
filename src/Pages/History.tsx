import React from "react";
import {
  useGetRemindersQuery,
  useMarkSeenMutation,
  useDeleteReminderMutation,
  useResetSampleMutation,
} from "../Redux/reminderApi";
import type { Reminder as ReminderType } from "../Redux/reminderApi";

const History: React.FC = () => {
  const { data, isLoading, isError, error} = useGetRemindersQuery();
  const [markSeen] = useMarkSeenMutation();
  const [deleteReminder] = useDeleteReminderMutation();
  const [resetSample, { isLoading: isResetting }] = useResetSampleMutation();
  console.log(error)

  if (isLoading) return <div className="p-4 text-gray-600">Loading reminders...</div>;
  if (isError)
    return (
      <div className="p-4 text-red-600">⚠️ Could not fetch reminders. Please start your backend server.</div>
    );

  const reminders: ReminderType[] = data || [];

  const handleMarkSeen = async (id: string) => {
    try {
      await markSeen(id).unwrap();
    } catch (e) {
      console.error("Failed to mark seen", e);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this reminder?")) return;
    try {
      await deleteReminder(id).unwrap();
    } catch (e) {
      console.error("Failed to delete", e);
    }
  };

  const handleReset = async () => {
    if (!confirm("Reset sample reminders? This will overwrite existing reminders.")) return;
    try {
      await resetSample().unwrap();
    } catch (e) {
      console.error("Failed to reset samples", e);
    }
  };

  const fmtDate = (iso?: string) => (iso ? new Date(iso).toLocaleDateString() : "-");
  const fmtTime = (iso?: string) =>
    iso ? new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "-";

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">History</h1>
            <p className="text-sm text-gray-500">Your reminder activity — date, time and last seen</p>
          </div>
          <div>
            <button
              onClick={handleReset}
              disabled={isResetting}
              className="px-3 py-2  bg-[#0D9165] text-white rounded-md text-sm hover:bg-indigo-700 disabled:opacity-50"
            >
              Reset sample
            </button>
          </div>
        </header>

        {reminders.length === 0 ? (
          <div className="border border-dashed border-gray-300 rounded-lg p-8 text-center text-gray-500">
            <p className="mb-2">No reminders found.</p>
            <p className="text-sm">Create a reminder and it will appear here with date, time and last seen.</p>
          </div>
        ) : (
          <ul className="space-y-4">
            {reminders
              .slice()
              .sort((a, b) => new Date(b.datetime).getTime() - new Date(a.datetime).getTime())
              .map((r) => (
                <li key={r._id} className="bg-white shadow-sm rounded-lg p-4 flex items-center justify-between">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${new Date(r.datetime).getTime() < Date.now() ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v.01" />
                      </svg>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-medium text-gray-800">{r.title}</h3>
                        <span className="text-sm text-gray-400">•</span>
                        <span className="text-sm text-gray-500">{fmtDate(r.datetime)}</span>
                        <span className="text-sm text-gray-400">{fmtTime(r.datetime)}</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">Created: {fmtDate(r.createdAt)} {fmtTime(r.createdAt)}</p>
                      <p className="text-sm text-gray-500 mt-1">Last seen: {r.lastSeen ? `${fmtDate(r.lastSeen)} ${fmtTime(r.lastSeen)}` : 'Not seen yet'}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleMarkSeen(r._id)}
                      className="px-3 py-1.5 bg-white border border-gray-200 text-sm rounded-md hover:bg-gray-50"
                    >
                      Mark seen
                    </button>
                    <button
                      onClick={() => handleDelete(r._id)}
                      className="px-3 py-1.5 bg-red-50 text-red-600 border border-red-100 text-sm rounded-md hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default History;
