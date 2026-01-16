import { useState, useEffect, useRef } from 'react'
import { handleCommand } from '../lib/machineCommands'

const Terminal = ({ machineState, scenarioInfo, currentStep }) => {
  const [history, setHistory] = useState([])
  const [currentInput, setCurrentInput] = useState('')
  const [commandHistory, setCommandHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const terminalRef = useRef(null)
  const inputRef = useRef(null)
  const [isInitialized, setIsInitialized] = useState(false)

  // Initialize welcome message and scenario logs once
  useEffect(() => {
    if (!isInitialized && scenarioInfo) {
      const initialLogs = [
        { type: 'system', content: `Welcome to StackTrail Lab Environment` },
        { type: 'system', content: `Scenario: ${scenarioInfo?.title || 'Unknown'}` },
        { type: 'system', content: `Difficulty: ${scenarioInfo?.difficulty || 'Unknown'}` },
        { type: 'system', content: `Type 'help' for available commands.\n` }
      ]

      // Add scenario-specific initial logs
      const scenarioTitle = scenarioInfo?.title?.toLowerCase() || ''
      if (scenarioTitle.includes('latency') || scenarioTitle.includes('spike')) {
        initialLogs.push(
          { type: 'output', content: `[INFO] System initialized` },
          { type: 'output', content: `[WARN] High latency detected on API endpoints (avg: 450ms)` },
          { type: 'output', content: `[WARN] CPU usage elevated: 78%` }
        )
      } else if (scenarioTitle.includes('database') || scenarioTitle.includes('db')) {
        initialLogs.push(
          { type: 'output', content: `[INFO] System initialized` },
          { type: 'output', content: `[WARN] Database connection pool exhausted` },
          { type: 'output', content: `[ERROR] Slow queries detected (>2s response time)` }
        )
      } else if (scenarioTitle.includes('memory')) {
        initialLogs.push(
          { type: 'output', content: `[INFO] System initialized` },
          { type: 'output', content: `[WARN] Memory usage: 89% (14.2GB / 16GB)` },
          { type: 'output', content: `[WARN] Possible memory leak in api-server process` }
        )
      } else if (scenarioTitle.includes('crash') || scenarioTitle.includes('restart')) {
        initialLogs.push(
          { type: 'output', content: `[INFO] System initialized` },
          { type: 'output', content: `[ERROR] Pod api-server-7d9f8b5c crashed` },
          { type: 'output', content: `[WARN] Restart count: 3` }
        )
      } else {
        initialLogs.push(
          { type: 'output', content: `[INFO] System initialized` },
          { type: 'output', content: `[INFO] All services running normally` }
        )
      }

      initialLogs.push({ type: 'output', content: '' })
      setHistory(initialLogs)
      setIsInitialized(true)
    }
  }, [scenarioInfo, isInitialized])

  // Auto-scroll to bottom when history updates
  useEffect(() => {
    if (terminalRef.current) {
      // Use setTimeout to ensure DOM has updated
      setTimeout(() => {
        if (terminalRef.current) {
          terminalRef.current.scrollTop = terminalRef.current.scrollHeight
        }
      }, 0)
    }
  }, [history])

  // Notify when scenario step changes
  useEffect(() => {
    if (isInitialized && currentStep) {
      setHistory(prev => [...prev, {
        type: 'system',
        content: `\n[STEP UPDATE] New situation detected. System state may have changed.\n`
      }])
    }
  }, [currentStep, isInitialized])

  const executeCommand = (cmd) => {
    const trimmedCmd = cmd.trim()
    if (!trimmedCmd) return

    // Add command to history
    setHistory(prev => [...prev, {
      type: 'command',
      content: `user@stacktrail-lab:~$ ${trimmedCmd}`
    }])

    // Save to command history for up/down arrow
    setCommandHistory(prev => [...prev, trimmedCmd])
    setHistoryIndex(-1)

    // Execute command
    try {
      const result = handleCommand(trimmedCmd, machineState)
      
      if (result.type === 'clear') {
        // Clear terminal history but keep welcome message
        setHistory([
          { type: 'system', content: `Terminal cleared` },
          { type: 'output', content: '' }
        ])
      } else {
        setHistory(prev => [...prev, {
          type: result.type || 'output',
          content: result.content || 'Command executed'
        }])
      }
    } catch (error) {
      setHistory(prev => [...prev, {
        type: 'error',
        content: `Error executing command: ${error.message}`
      }])
    }

    setCurrentInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      executeCommand(currentInput)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (commandHistory.length > 0) {
        const newIndex = historyIndex + 1
        if (newIndex < commandHistory.length) {
          setHistoryIndex(newIndex)
          setCurrentInput(commandHistory[commandHistory.length - 1 - newIndex])
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setCurrentInput(commandHistory[commandHistory.length - 1 - newIndex])
      } else if (historyIndex === 0) {
        setHistoryIndex(-1)
        setCurrentInput('')
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      // Basic tab completion could be added here
    } else if (e.key === 'c' && e.ctrlKey) {
      e.preventDefault()
      setCurrentInput('')
      setHistory(prev => [...prev, {
        type: 'command',
        content: `user@stacktrail-lab:~$ ${currentInput}^C`
      }])
    }
  }

  const focusInput = () => {
    inputRef.current?.focus()
  }

  return (
    <div className="w-full h-full max-h-[70vh] min-h-0 flex flex-col bg-black font-mono text-sm">
      {/* Hints Panel */}
      <div className="bg-zinc-900/80 border-b border-zinc-700 px-4 py-2 text-xs flex-shrink-0">
        <div className="flex items-center gap-2 text-zinc-400">
          <span className="font-semibold text-zinc-300">Useful Commands:</span>
          <span className="text-cyan-400">top</span>
          <span className="text-zinc-600">|</span>
          <span className="text-cyan-400">docker ps</span>
          <span className="text-zinc-600">|</span>
          <span className="text-cyan-400">kubectl get pods</span>
          <span className="text-zinc-600">|</span>
          <span className="text-cyan-400">tail /var/log/api.log</span>
          <span className="text-zinc-600">|</span>
          <span className="text-cyan-400">grep ERROR</span>
        </div>
      </div>

      {/* Terminal Output */}
      <div
        ref={terminalRef}
        onClick={focusInput}
        className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-4 cursor-text scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-zinc-900 overscroll-contain"
        style={{ 
          scrollbarWidth: 'thin',
          scrollbarColor: '#3f3f46 #18181b'
        }}
      >
        {history.map((entry, index) => (
          <div key={index} className={`mb-1 ${
            entry.type === 'command' ? 'text-green-400' :
            entry.type === 'system' ? 'text-cyan-400' :
            entry.type === 'error' ? 'text-red-400' :
            'text-zinc-300'
          }`}>
            <pre className="whitespace-pre-wrap break-words">{entry.content}</pre>
          </div>
        ))}

        {/* Current Input Line */}
        <div className="flex items-start text-green-400">
          <span className="mr-2 select-none">user@stacktrail-lab:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-white caret-white"
            autoFocus
            spellCheck={false}
            autoComplete="off"
          />
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-t border-white/10 text-xs text-zinc-500 flex-shrink-0">
        <div className="flex items-center gap-4">
          <span>Terminal v1.0</span>
          <span>•</span>
          <span>Connected</span>
        </div>
        <div className="flex items-center gap-2">
          <kbd className="px-1 py-0.5 bg-zinc-800 rounded text-[10px]">↑↓</kbd>
          <span>History</span>
          <span>•</span>
          <kbd className="px-1 py-0.5 bg-zinc-800 rounded text-[10px]">Ctrl+C</kbd>
          <span>Cancel</span>
        </div>
      </div>
    </div>
  )
}

export default Terminal
