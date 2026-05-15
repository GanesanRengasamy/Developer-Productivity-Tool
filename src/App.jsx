import { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import TaskModal from './components/TaskModal'
import Header from './components/Header'
import AIAssistant from './components/AIAssistant'
import { initialTasks } from './data/tasks'

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('devflow-tasks')
    return saved ? JSON.parse(saved) : initialTasks
  })
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [filter, setFilter] = useState('all')
  const [aiCurrentTask, setAiCurrentTask] = useState(null)

  useEffect(() => {
    localStorage.setItem('devflow-tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (task) => {
    const newTask = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    setTasks([newTask, ...tasks])
    setIsModalOpen(false)
  }

  const updateTask = (updatedTask) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t))
    setEditingTask(null)
    setIsModalOpen(false)
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  const toggleStatus = (id) => {
    setTasks(tasks.map(t => {
      if (t.id !== id) return t
      const statusOrder = ['todo', 'in-progress', 'done']
      const currentIndex = statusOrder.indexOf(t.status)
      const nextIndex = (currentIndex + 1) % statusOrder.length
      return { ...t, status: statusOrder[nextIndex] }
    }))
  }

  const openAddModal = () => {
    setAiCurrentTask(null)
    setEditingTask(null)
    setIsModalOpen(true)
  }

  const openEditModal = (task) => {
    setAiCurrentTask(task)
    setEditingTask(task)
    setIsModalOpen(true)
  }

  const handleInsertDescription = (description) => {
    if (editingTask) {
      setEditingTask(prev => ({ ...prev, description }))
    }
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true
    return task.status === filter
  })

  const stats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    done: tasks.filter(t => t.status === 'done').length,
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 transition-colors duration-300">
      <Header onAddTask={openAddModal} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Dashboard
          tasks={filteredTasks}
          stats={stats}
          filter={filter}
          setFilter={setFilter}
          onEdit={openEditModal}
          onDelete={deleteTask}
          onToggleStatus={toggleStatus}
          onAddTask={openAddModal}
        />
      </main>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingTask(null)
        }}
        onSubmit={editingTask ? updateTask : addTask}
        task={editingTask}
        onAiAssist={() => setAiCurrentTask(editingTask)}
      />

      <AIAssistant 
        onInsertDescription={handleInsertDescription} 
        currentTask={aiCurrentTask}
      />
    </div>
  )
}

export default App