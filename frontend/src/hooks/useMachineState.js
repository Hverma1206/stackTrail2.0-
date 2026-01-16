import { useState, useCallback } from 'react'

export const useMachineState = (scenarioInfo, currentStep) => {
  const [machineState, setMachineState] = useState({
    // System metrics
    cpu: 15,
    memory: 42,
    disk: 68,
    dbWaitMs: 40,
    
    // Process states
    processes: [
      { pid: 1234, name: 'api-server', cpu: 12.3, mem: 15.2, status: 'running' },
      { pid: 1235, name: 'db-service', cpu: 8.1, mem: 22.5, status: 'running' },
      { pid: 1236, name: 'redis', cpu: 2.1, mem: 5.3, status: 'running' },
      { pid: 1237, name: 'nginx', cpu: 1.2, mem: 3.1, status: 'running' }
    ],
    
    // Logs buffer
    logs: {
      api: [
        '[INFO] API server started on port 8080',
        '[INFO] Database connection established'
      ],
      payment: [
        '[INFO] Payment service initialized',
        '[INFO] Payment processor ready'
      ],
      db: [
        '[INFO] PostgreSQL 14.2 initialized',
        '[INFO] Database ready for connections'
      ],
      system: [
        '[INFO] System initialization complete'
      ]
    },
    
    // Docker/K8s state
    containers: [
      { id: 'a1b2c3d4', name: 'api-server', status: 'Up', ports: '8080:8080' },
      { id: 'e5f6g7h8', name: 'postgres', status: 'Up', ports: '5432:5432' },
      { id: 'i9j0k1l2', name: 'redis', status: 'Up', ports: '6379:6379' }
    ],
    
    pods: [
      { name: 'api-server-7d9f8b5c-vx7qm', status: 'Running', restarts: 0 },
      { name: 'db-statefulset-0', status: 'Running', restarts: 0 }
    ],
    
    // Network state
    network: {
      latency: 24,
      errors: 0,
      connections: 145
    },
    
    // File system
    files: {
      '/var/log/api.log': 'exists',
      '/var/log/db.log': 'exists',
      '/var/log/nginx.log': 'exists',
      '/etc/config.yaml': 'exists'
    },
    
    // Scenario-specific flags
    scenarioFlags: {
      scenarioId: null,
      currentStepId: null,
      stepHistory: [],
      fraudLatencyMs: 0
    }
  })

  const updateMachineState = useCallback((step) => {
    if (!step) return

    // Update state based on scenario context
    const context = step.context?.toLowerCase() || ''
    
    setMachineState(prev => {
      const newState = {
        ...prev,
        logs: { ...prev.logs },
        scenarioFlags: { ...prev.scenarioFlags }
      }

      const scenarioId = scenarioInfo?.id || null
      const stepId = step.id
      newState.scenarioFlags.scenarioId = scenarioId
      newState.scenarioFlags.currentStepId = stepId
      const history = newState.scenarioFlags.stepHistory || []
      
      // Detect scenario type and adjust metrics
      if (context.includes('latency') || context.includes('spike') || context.includes('slow')) {
        newState.cpu = Math.min(95, prev.cpu + 20)
        newState.processes = prev.processes.map(p => 
          p.name === 'api-server' 
            ? { ...p, cpu: Math.min(85, p.cpu + 30) }
            : p
        )
        newState.logs.api = [
          ...prev.logs.api,
          `[WARN] High latency detected: ${Math.floor(Math.random() * 500 + 200)}ms`
        ].slice(-10) // Keep last 10 logs
      }
      
      if (context.includes('database') || context.includes('db') || context.includes('query')) {
        newState.processes = prev.processes.map(p => 
          p.name === 'db-service' 
            ? { ...p, cpu: Math.min(90, p.cpu + 35), status: 'high-load' }
            : p
        )
        newState.logs.db = [
          ...prev.logs.db,
          `[WARN] Slow query detected: SELECT * FROM large_table took ${Math.floor(Math.random() * 3000 + 1000)}ms`
        ].slice(-10)
      }
      
      if (context.includes('memory') || context.includes('leak')) {
        newState.memory = Math.min(95, prev.memory + 25)
        newState.logs.system = [
          ...prev.logs.system,
          `[WARN] Memory usage high: ${newState.memory}%`
        ].slice(-10)
      }
      
      if (context.includes('restart') || context.includes('crash')) {
        newState.pods = prev.pods.map(p => ({
          ...p,
          restarts: p.restarts + 1,
          status: 'CrashLoopBackOff'
        }))
        newState.logs.system = [
          ...prev.logs.system,
          `[ERROR] Pod ${prev.pods[0]?.name} crashed and restarted`
        ].slice(-10)
      }
      
      if (context.includes('deploy') || context.includes('release')) {
        newState.containers = prev.containers.map(c => ({
          ...c,
          status: 'Restarting'
        }))
        setTimeout(() => {
          setMachineState(s => ({
            ...s,
            containers: s.containers.map(c => ({ ...c, status: 'Up' }))
          }))
        }, 2000)
      }

      // Scenario-specific evolution: Payment Processing Failures (be-medium-1)
      if (scenarioId === 'be-medium-1' && stepId && !history.includes(stepId)) {
        history.push(stepId)
        newState.scenarioFlags.stepHistory = history

        if (stepId === 'be-med-1-step-1') {
          newState.cpu = 22
          newState.dbWaitMs = 180
          newState.logs.api = [
            ...newState.logs.api,
            '[WARN] Payment request timeout after 1200ms (order_id=94813)',
            '[WARN] Payment success rate dropped to 92% under load'
          ].slice(-20)
        }

        if (stepId === 'be-med-1-step-2a' || stepId === 'be-med-1-step-2b') {
          newState.scenarioFlags.fraudLatencyMs = 850
          newState.logs.payment = [
            ...newState.logs.payment,
            '[WARN] fraud-service timeout after 850ms (trace_id=7f2a9c)',
            '[WARN] downstream=fraud-service status=TIMEOUT retries=2'
          ].slice(-20)
        }

        if (stepId === 'be-med-1-step-3') {
          newState.dbWaitMs = 260
          newState.processes = newState.processes.map(p =>
            p.name === 'db-service' ? { ...p, cpu: 72, status: 'high-load' } : p
          )
          newState.logs.db = [
            ...newState.logs.db,
            '[WARN] Slow SELECT on payments: 2400ms (missing index suspected)',
            '[HINT] Consider index on payments(status, created_at)'
          ].slice(-20)
        }

        if (stepId === 'be-med-1-step-4') {
          newState.cpu = 18
          newState.dbWaitMs = 40
          newState.logs.payment = [
            ...newState.logs.payment,
            '[INFO] Payment confirmed order_id=94816 status=SUCCESS',
            '[INFO] Payment confirmed order_id=94817 status=SUCCESS'
          ].slice(-20)
        }
      }
      
      return newState
    })
  }, [scenarioInfo])

  return { machineState, updateMachineState, setMachineState }
}
