import { useState, useEffect } from 'react'
import Terminal from './Terminal'
import { useMachineState } from '../hooks/useMachineState'

const MachinePanel = ({ scenarioInfo, currentStep }) => {
  const [machineStatus, setMachineStatus] = useState('stopped') // stopped | loading | running
  const { machineState, updateMachineState } = useMachineState(scenarioInfo, currentStep)
  const [loadingMessages, setLoadingMessages] = useState([])

  // Update machine state when step changes
  useEffect(() => {
    if (machineStatus === 'running' && currentStep) {
      updateMachineState(currentStep)
    }
  }, [currentStep, machineStatus, updateMachineState])

  const startMachine = async () => {
    setMachineStatus('loading')
    setLoadingMessages([])

    const messages = [
      'Provisioning isolated environment...',
      'Configuring network policies...',
      'Initializing security sandbox...',
      'Loading system resources...',
      'Machine ready ✓'
    ]

    // Simulate loading with messages
    for (let i = 0; i < messages.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400))
      setLoadingMessages(prev => [...prev, messages[i]])
    }

    await new Promise(resolve => setTimeout(resolve, 500))
    setMachineStatus('running')
  }

  const resetMachine = () => {
    setMachineStatus('stopped')
    setLoadingMessages([])
  }

  return (
    <div className="h-full flex flex-col bg-[#0a0a0c] border-l border-white/10">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-zinc-900/50">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${
            machineStatus === 'running' ? 'bg-green-500 animate-pulse' : 
            machineStatus === 'loading' ? 'bg-yellow-500 animate-pulse' : 
            'bg-zinc-600'
          }`} />
          <span className="font-mono text-sm text-zinc-400">
            {machineStatus === 'running' ? 'Machine Active' : 
             machineStatus === 'loading' ? 'Starting...' : 
             'Machine Offline'}
          </span>
        </div>
        
        {machineStatus === 'running' && (
          <button
            onClick={resetMachine}
            className="px-3 py-1 text-xs font-mono text-red-400 hover:text-red-300 border border-red-500/30 rounded hover:bg-red-500/10 transition-colors"
          >
            Reset Machine
          </button>
        )}
      </div>

      {/* Content Area */}
      <div className={`flex-1 min-h-0 ${machineStatus === 'running' ? 'flex' : 'flex items-center justify-center'} p-6 ${machineStatus === 'running' ? '' : 'overflow-hidden'}`}>
        {machineStatus === 'stopped' && (
          <div className="text-center space-y-6 max-w-md">
            <h3 className="text-xl font-bold font-mono text-white">
              Isolated Lab Machine
            </h3>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Start the simulated machine to interact with a realistic terminal environment. 
              Execute commands and analyze logs to solve the scenario.
            </p>
            <button
              onClick={startMachine}
              className="px-8 py-3 bg-green-500 hover:bg-green-600 text-black font-mono font-bold rounded transition-all hover:scale-105 active:scale-95"
            >
              Start Machine
            </button>
            <div className="text-xs text-zinc-600 font-mono">
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="text-green-500">●</span> Simulated Environment
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="text-green-500">●</span> No Real System Access
              </div>
            </div>
          </div>
        )}

        {machineStatus === 'loading' && (
          <div className="text-center space-y-6 max-w-md w-full">
            <div className="flex items-center justify-center mb-6">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-500" />
            </div>
            <div className="bg-zinc-900/50 border border-white/10 rounded p-6 text-left">
              {loadingMessages.map((msg, index) => (
                <div
                  key={index}
                  className="font-mono text-sm text-zinc-300 mb-2 flex items-center gap-2 animate-fadeIn"
                >
                  <span className="text-green-500">→</span>
                  {msg}
                </div>
              ))}
            </div>
          </div>
        )}

        {machineStatus === 'running' && (
          <div className="w-full h-full min-h-0 flex flex-col overflow-hidden">
            <Terminal 
              machineState={machineState}
              scenarioInfo={scenarioInfo} 
              currentStep={currentStep}
              onReset={resetMachine}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default MachinePanel
