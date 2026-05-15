import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  Bug, 
  Zap, 
  Lightbulb,
  Pencil,
  Trash2,
  Filter,
  LayoutGrid,
  List,
  Plus
} from 'lucide-react'
import { useState } from 'react'

const statusConfig = {
  'todo': { label: 'To Do', color: 'text-slate-500 dark:text-slate-400', bg: 'bg-slate-200 dark:bg-slate-700', icon: Circle },
  'in-progress': { label: 'In Progress', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-900/30', icon: Clock },
  'done': { label: 'Done', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-100 dark:bg-emerald-900/30', icon: CheckCircle2 },
}

const priorityConfig = {
  'critical': { label: 'Critical', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/30' },
  'high': { label: 'High', color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-100 dark:bg-orange-900/30' },
  'medium': { label: 'Medium', color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-100 dark:bg-yellow-900/30' },
  'low': { label: 'Low', color: 'text-slate-500 dark:text-slate-400', bg: 'bg-slate-200 dark:bg-slate-700' },
}

const typeConfig = {
  'feature': { label: 'Feature', icon: Lightbulb, color: 'text-indigo-600 dark:text-indigo-400' },
  'bug': { label: 'Bug', icon: Bug, color: 'text-red-600 dark:text-red-400' },
  'task': { label: 'Task', icon: Zap, color: 'text-amber-600 dark:text-amber-400' },
}

function StatCard({ label, value, color, icon: Icon }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 sm:p-6 transition-colors duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium transition-colors duration-300">{label}</p>
          <p className={`text-3xl font-bold mt-1 ${color} transition-colors duration-300`}>{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${color.replace('text-', 'bg-').replace(/-600|-400/g, (m) => m === '-600' ? '-100' : '/20')} transition-colors duration-300`}>
          <Icon className={`w-6 h-6 ${color} transition-colors duration-300`} />
        </div>
      </div>
    </div>
  )
}

function TaskCard({ task, onEdit, onDelete, onToggleStatus }) {
  const status = statusConfig[task.status]
  const priority = priorityConfig[task.priority]
  const type = typeConfig[task.type]
  const TypeIcon = type.icon
  const StatusIcon = status.icon

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 hover:border-indigo-300 dark:hover:border-slate-600 transition-colors duration-200">
      <div className="flex items-start justify-between gap-4">
        <button
          onClick={() => onToggleStatus(task.id)}
          className="mt-1 flex-shrink-0 text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <StatusIcon className="w-5 h-5" />
        </button>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${type.color} ${type.color.replace('text-', 'bg-').replace(/-600|-400/g, (m) => m === '-600' ? '-100' : '/20')} transition-colors`}>
              <TypeIcon className="w-3 h-3" />
              {type.label}
            </span>
            <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${priority.color} ${priority.bg} transition-colors`}>
              {priority.label}
            </span>
          </div>
          
          <h3 className="text-slate-900 dark:text-white font-medium mt-2 transition-colors duration-300">{task.title}</h3>
          {task.description && (
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 line-clamp-2 transition-colors duration-300">{task.description}</p>
          )}
          
          <div className="flex items-center gap-2 mt-3">
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${status.bg} ${status.color} transition-colors`}>
              <StatusIcon className="w-3 h-3" />
              {status.label}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="p-2 text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-slate-400 dark:text-slate-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Dashboard({ tasks, stats, filter, setFilter, onEdit, onDelete, onToggleStatus, onAddTask }) {
  const [viewMode, setViewMode] = useState('list')

  return (
    <div>
      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Tasks" value={stats.total} color="text-indigo-600 dark:text-indigo-400" icon={LayoutGrid} />
        <StatCard label="To Do" value={stats.todo} color="text-slate-500 dark:text-slate-400" icon={Circle} />
        <StatCard label="In Progress" value={stats.inProgress} color="text-amber-600 dark:text-amber-400" icon={Clock} />
        <StatCard label="Done" value={stats.done} color="text-emerald-600 dark:text-emerald-400" icon={CheckCircle2} />
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400 dark:text-slate-500" />
          <div className="flex gap-1">
            {['all', 'todo', 'in-progress', 'done'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  filter === f
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {f === 'all' ? 'All' : statusConfig[f]?.label}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex items-center gap-1 bg-slate-200 dark:bg-slate-700 rounded-lg p-1 transition-colors">
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded transition-colors ${viewMode === 'list' ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white'}`}
          >
            <List className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded transition-colors ${viewMode === 'grid' ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white'}`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tasks List */}
      {tasks.length === 0 ? (
        <div className="text-center py-16">
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 max-w-md mx-auto transition-colors duration-300">
            <LayoutGrid className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4 transition-colors" />
            <h3 className="text-slate-900 dark:text-white font-medium text-lg transition-colors">No tasks found</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 transition-colors">
              {filter === 'all' 
                ? 'Get started by creating your first task or feature request.' 
                : `No tasks with status "${statusConfig[filter]?.label}". Try a different filter.`}
            </p>
            {filter === 'all' && (
              <button
                onClick={onAddTask}
                className="mt-4 inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg transition-colors duration-200"
              >
                <Plus className="w-4 h-4" />
                Create Task
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggleStatus={onToggleStatus}
            />
          ))}
        </div>
      )}
    </div>
  )
}