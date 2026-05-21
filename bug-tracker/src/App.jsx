import { useState } from "react";
import BugCard from "./components/BugCard";
import BugForm from "./components/BugForm";
import { initialBugs } from "./data/sampleData";

const statusFilters = [
  { value: "all", label: "All Bugs" },
  { value: "open", label: "Open" },
  { value: "in-progress", label: "In Progress" },
  { value: "fixed", label: "Fixed" },
];

function App() {
  const [bugs, setBugs] = useState(initialBugs);
  const [filter, setFilter] = useState("all");

  const addBug = (newBug) => {
    const bug = {
      ...newBug,
      id: Date.now(),
    };
    setBugs((prev) => [bug, ...prev]);
  };

  const updateBugStatus = (bugId, newStatus) => {
    setBugs((prev) =>
      prev.map((bug) =>
        bug.id === bugId ? { ...bug, status: newStatus } : bug
      )
    );
  };

  const filteredBugs = bugs.filter(
    (bug) => filter === "all" || bug.status === filter
  );

  const getStatusCounts = () => {
    return {
      all: bugs.length,
      open: bugs.filter((b) => b.status === "open").length,
      "in-progress": bugs.filter((b) => b.status === "in-progress").length,
      fixed: bugs.filter((b) => b.status === "fixed").length,
    };
  };

  const counts = getStatusCounts();

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">
                  Bug Tracker
                </h1>
                <p className="text-xs text-slate-500">
                  Track and manage project issues
                </p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-blue-500 rounded-full"></span>
                <span className="text-slate-600">
                  Open{" "}
                  <span className="font-semibold text-slate-800">
                    {counts.open}
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-purple-500 rounded-full"></span>
                <span className="text-slate-600">
                  In Progress{" "}
                  <span className="font-semibold text-slate-800">
                    {counts["in-progress"]}
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-green-500 rounded-full"></span>
                <span className="text-slate-600">
                  Fixed{" "}
                  <span className="font-semibold text-slate-800">
                    {counts.fixed}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Tabs */}
        <div className="flex items-center gap-1 mb-6 bg-white p-1 rounded-lg border border-slate-200 w-fit">
          {statusFilters.map((status) => (
            <button
              key={status.value}
              onClick={() => setFilter(status.value)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 ${
                filter === status.value
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {status.label}
              <span
                className={`ml-2 px-2 py-0.5 text-xs rounded-full ${
                  filter === status.value
                    ? "bg-indigo-500 text-indigo-100"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {counts[status.value]}
              </span>
            </button>
          ))}
        </div>

        {/* Add Bug Form */}
        <BugForm onAddBug={addBug} />

        {/* Bug List */}
        <div className="space-y-4">
          {filteredBugs.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-slate-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-slate-800 mb-1">
                No bugs found
              </h3>
              <p className="text-slate-500">
                {filter === "all"
                  ? "No bugs have been reported yet."
                  : `No bugs with "${filter.replace("-", " ")}" status.`}
              </p>
            </div>
          ) : (
            filteredBugs.map((bug) => (
              <BugCard
                key={bug.id}
                bug={bug}
                onStatusChange={updateBugStatus}
              />
            ))
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-slate-500">
            Bug Tracker v1.0 — Built with React & Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
