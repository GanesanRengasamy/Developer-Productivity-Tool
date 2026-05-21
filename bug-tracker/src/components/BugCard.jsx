const priorityConfig = {
  low: {
    label: "Low",
    bgColor: "bg-slate-100",
    textColor: "text-slate-700",
  },
  medium: {
    label: "Medium",
    bgColor: "bg-amber-100",
    textColor: "text-amber-700",
  },
  high: {
    label: "High",
    bgColor: "bg-red-100",
    textColor: "text-red-700",
  },
};

const statusConfig = {
  open: {
    label: "Open",
    bgColor: "bg-blue-100",
    textColor: "text-blue-700",
    dotColor: "bg-blue-500",
  },
  "in-progress": {
    label: "In Progress",
    bgColor: "bg-purple-100",
    textColor: "text-purple-700",
    dotColor: "bg-purple-500",
  },
  fixed: {
    label: "Fixed",
    bgColor: "bg-green-100",
    textColor: "text-green-700",
    dotColor: "bg-green-500",
  },
};

function BugCard({ bug, onStatusChange }) {
  const priority = priorityConfig[bug.priority] || priorityConfig.low;
  const status = statusConfig[bug.status] || statusConfig.open;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="font-semibold text-slate-800 text-lg leading-tight">
          {bug.title}
        </h3>
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-medium ${priority.bgColor} ${priority.textColor} shrink-0`}
        >
          {priority.label}
        </span>
      </div>

      <p className="text-slate-600 text-sm mb-4 leading-relaxed">
        {bug.description}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${status.dotColor}`}
          ></span>
          <span className={`text-sm font-medium ${status.textColor}`}>
            {status.label}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">{bug.createdAt}</span>
          <select
            value={bug.status}
            onChange={(e) => onStatusChange(bug.id, e.target.value)}
            className="text-xs border border-slate-200 rounded-md px-2 py-1.5 text-slate-600 bg-slate-50 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 cursor-pointer transition-colors"
          >
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="fixed">Fixed</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default BugCard;
