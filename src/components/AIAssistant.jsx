import { useState, useRef, useEffect } from 'react'
import { 
  Sparkles, 
  Send, 
  X, 
  Bot, 
  User, 
  Lightbulb, 
  FileText,
  Bug,
  Loader2,
  Minimize2,
  Maximize2
} from 'lucide-react'

const AI_PROMPTS = {
  suggestDescription: (title, type) => {
    if (type === 'bug') {
      return `Suggest a detailed bug report for: "${title}". Include: steps to reproduce, expected behavior, actual behavior, and environment. Format as structured markdown.`
    }
    return `Suggest a detailed description for the task: "${title}". Include context, acceptance criteria, and technical notes. Format as structured markdown.`
  },
  summarizeBug: (description) => `Summarize this bug report concisely, extracting: root cause (if mentioned), impact level, and suggested fix: "${description}"`,
  improveTask: (task) => `Suggest improvements for this task: Title: "${task.title}", Description: "${task.description}". Include suggested acceptance criteria.`
}

const AI_SUGGESTIONS = {
  'bug-descriptions': [
    'Steps to reproduce: 1) Navigate to the affected page 2) Perform the action that triggers the bug 3) Observe unexpected behavior',
    'Expected behavior: The system should handle this case gracefully without errors',
    'Actual behavior: An error occurs or unexpected results are returned',
    'Environment: Include OS, browser version, and any relevant configuration'
  ],
  'feature-descriptions': [
    'User story: As a [user type], I want [goal] so that [benefit]',
    'Acceptance criteria: 1) [criterion 1] 2) [criterion 2] 3) [criterion 3]',
    'Technical notes: Consider API changes, database migrations, and backward compatibility'
  ],
  'task-descriptions': [
    'Context: Why is this task needed? What problem does it solve?',
    'Scope: Define clear boundaries for what this task includes/excludes',
    'Dependencies: List any related tasks, PRs, or external systems'
  ]
}

function generateMockResponse(prompt, type) {
  const lowerPrompt = prompt.toLowerCase()
  
  if (lowerPrompt.includes('summarize')) {
    return `## Bug Summary

**Impact Level**: Medium

**Root Cause**: Likely related to input validation or error handling in the affected component.

**Suggested Fix**: 
- Add proper null checks
- Implement error boundaries
- Add defensive programming where needed

**Priority Recommendation**: Consider marking as \`high\` priority if this bug affects production users.`
  }
  
  if (lowerPrompt.includes('improve')) {
    return `## Task Improvement Suggestions

**Enhanced Description**:
Consider breaking this task into smaller subtasks if it takes more than 4 hours.

**Suggested Acceptance Criteria**:
- [ ] Primary functionality works as expected
- [ ] Edge cases handled gracefully
- [ ] Unit tests added/modified
- [ ] Documentation updated if needed

**Technical Notes**:
This task may benefit from a spike first to investigate the technical approach.`
  }
  
  if (lowerPrompt.includes('bug')) {
    return `## Bug Report Template

**Steps to Reproduce**:
1. Navigate to the affected feature
2. Trigger the specific condition
3. Observe the error behavior

**Expected Behavior**:
The application should handle this scenario gracefully with appropriate user feedback.

**Actual Behavior**:
[Describe what currently happens]

**Environment**:
- OS: [Your OS]
- Browser: [Browser and version]
- App Version: [Current version]

**Additional Context**:
[Any other relevant information]`
  }
  
  return `## Task Description

**Overview**:
This task involves implementing the requested feature with attention to code quality and maintainability.

**Detailed Requirements**:
- Primary deliverable with clear success criteria
- Secondary considerations addressed
- Edge cases handled appropriately

**Technical Approach**:
1. Research existing patterns in codebase
2. Implement with test coverage
3. Add documentation if public APIs change

**Success Criteria**:
- [ ] Feature implemented and functional
- [ ] Tests passing
- [ ] No regressions in existing functionality`
}

export default function AIAssistant({ onInsertDescription, currentTask }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: `Hi! I'm your AI development assistant. I can help you with:\n\n• **Suggesting descriptions** for new tasks or features\n• **Summarizing bug reports** concisely\n• **Improving existing tasks** with acceptance criteria\n\n${currentTask ? `I noticed you're ${currentTask.id ? 'editing' : 'creating'} a task. Want me to suggest a description?` : 'Just click a button below or ask me anything!'}`,
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isOpen])

  const handleSend = async (text = input) => {
    if (!text.trim()) return
    
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: text,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700))
    
    const response = generateMockResponse(text)
    
    const assistantMessage = {
      id: Date.now() + 1,
      role: 'assistant',
      content: response,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, assistantMessage])
    setIsLoading(false)
  }

  const handleQuickAction = async (action) => {
    let prompt = ''
    
    switch (action) {
      case 'suggest-bug':
        prompt = AI_PROMPTS.suggestDescription(currentTask?.title || 'Sample bug', 'bug')
        break
      case 'suggest-feature':
        prompt = AI_PROMPTS.suggestDescription(currentTask?.title || 'Sample feature', 'feature')
        break
      case 'summarize-bug':
        prompt = AI_PROMPTS.summarizeBug(currentTask?.description || 'Sample bug description')
        break
      case 'improve-task':
        prompt = AI_PROMPTS.improveTask(currentTask || { title: 'Sample task', description: 'Sample description' })
        break
      default:
        prompt = input
    }
    
    await handleSend(prompt)
  }

  const handleInsertDescription = (content) => {
    if (onInsertDescription) {
      onInsertDescription(content)
    }
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white p-4 rounded-full shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:scale-105"
        aria-label="Open AI Assistant"
      >
        <Sparkles className="w-6 h-6" />
      </button>
    )
  }

  return (
    <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${isExpanded ? 'w-[480px]' : 'w-[380px]'}`}>
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-white" />
            <span className="font-semibold text-white">AI Assistant</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1.5 text-white/80 hover:text-white hover:bg-white/20 rounded-lg transition-colors"
              aria-label={isExpanded ? 'Minimize' : 'Expand'}
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-white/80 hover:text-white hover:bg-white/20 rounded-lg transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className={`h-[400px] overflow-y-auto p-4 space-y-4 ${isExpanded ? 'h-[500px]' : ''}`}>
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                msg.role === 'assistant' 
                  ? 'bg-indigo-100 dark:bg-indigo-900/50' 
                  : 'bg-slate-200 dark:bg-slate-700'
              }`}>
                {msg.role === 'assistant' ? (
                  <Bot className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                ) : (
                  <User className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                )}
              </div>
              <div className={`flex-1 ${msg.role === 'user' ? 'text-right' : ''}`}>
                <div className={`inline-block p-3 rounded-xl text-sm whitespace-pre-wrap ${
                  msg.role === 'assistant'
                    ? 'bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-200'
                    : 'bg-indigo-600 text-white'
                } transition-colors`}>
                  {msg.content}
                </div>
                
                {msg.role === 'assistant' && (
                  <div className="mt-2 flex gap-2">
                    <button
                      onClick={() => handleInsertDescription(msg.content)}
                      className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                    >
                      <FileText className="w-3 h-3" />
                      Use this
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center">
                <Bot className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div className="inline-flex items-center gap-2 p-3 rounded-xl bg-slate-100 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm">Thinking...</span>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        <div className="border-t border-slate-200 dark:border-slate-700 px-4 py-3 bg-slate-50 dark:bg-slate-800/50 transition-colors">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-2 transition-colors">Quick actions:</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleQuickAction('suggest-bug')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
            >
              <Bug className="w-3 h-3" />
              Bug Description
            </button>
            <button
              onClick={() => handleQuickAction('suggest-feature')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-200 dark:hover:bg-indigo-900/50 transition-colors"
            >
              <Lightbulb className="w-3 h-3" />
              Feature Description
            </button>
            <button
              onClick={() => handleQuickAction('summarize-bug')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 hover:bg-amber-200 dark:hover:bg-amber-900/50 transition-colors"
            >
              <FileText className="w-3 h-3" />
              Summarize Bug
            </button>
          </div>
        </div>

        {/* Input */}
        <div className="border-t border-slate-200 dark:border-slate-700 p-4 transition-colors">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
              placeholder="Ask me anything about your task..."
              className="flex-1 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-600 text-white p-2.5 rounded-xl transition-colors disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}