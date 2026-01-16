// Hardcoded scenarios data
// Each scenario follows the structure: 6-7 steps, branching paths, no correct/wrong feedback, ends with AI evaluation

export const SCENARIOS = [
  // =====================================================
  // BACKEND ENGINEER - EASY: API Latency Spike
  // =====================================================
  {
    id: 'be-easy-1',
    title: 'API Latency Spike',
    description: 'Traffic spike causes increased API latency. Diagnose and resolve the issue quickly.',
    role: 'Backend Engineer',
    difficulty: 'easy',
    root_step_id: 'be-easy-1-step-1',
    steps: {
      'be-easy-1-step-1': {
        id: 'be-easy-1-step-1',
        context: 'Traffic spike causes increased API latency.',
        options: [
          { id: 'be-easy-1-opt-1a', text: 'Restart API', next_step_id: 'be-easy-1-step-2a', quality: 'risky', xp: 5 },
          { id: 'be-easy-1-opt-1b', text: 'Inspect metrics', next_step_id: 'be-easy-1-step-2b', quality: 'good', xp: 15 },
          { id: 'be-easy-1-opt-1c', text: 'Scale backend', next_step_id: 'be-easy-1-step-2b', quality: 'good', xp: 12 }
        ]
      },
      'be-easy-1-step-2a': {
        id: 'be-easy-1-step-2a',
        context: 'Latency drops briefly, then spikes again.',
        options: [
          { id: 'be-easy-1-opt-2a1', text: 'Restart again', next_step_id: 'be-easy-1-step-3', quality: 'bad', xp: -10 },
          { id: 'be-easy-1-opt-2a2', text: 'Check database', next_step_id: 'be-easy-1-step-3', quality: 'good', xp: 15 }
        ]
      },
      'be-easy-1-step-2b': {
        id: 'be-easy-1-step-2b',
        context: 'Metrics show DB CPU high.',
        options: [
          { id: 'be-easy-1-opt-2b1', text: 'Check slow queries', next_step_id: 'be-easy-1-step-3', quality: 'good', xp: 15 },
          { id: 'be-easy-1-opt-2b2', text: 'Ignore DB', next_step_id: 'be-easy-1-step-3', quality: 'bad', xp: -10 }
        ]
      },
      'be-easy-1-step-3': {
        id: 'be-easy-1-step-3',
        context: 'Slow JOIN without index detected.',
        options: [
          { id: 'be-easy-1-opt-3a', text: 'Add index', next_step_id: 'be-easy-1-step-4', quality: 'good', xp: 20 },
          { id: 'be-easy-1-opt-3b', text: 'Add cache', next_step_id: 'be-easy-1-step-4', quality: 'risky', xp: 10 }
        ]
      },
      'be-easy-1-step-4': {
        id: 'be-easy-1-step-4',
        context: 'Latency stabilizes.',
        options: [
          { id: 'be-easy-1-opt-4a', text: 'Write postmortem', next_step_id: 'be-easy-1-step-5', quality: 'good', xp: 15 },
          { id: 'be-easy-1-opt-4b', text: 'Close incident', next_step_id: 'be-easy-1-step-5', quality: 'risky', xp: 5 }
        ]
      },
      'be-easy-1-step-5': {
        id: 'be-easy-1-step-5',
        context: 'Incident resolved.',
        options: [
          { id: 'be-easy-1-opt-5a', text: 'Complete evaluation', next_step_id: null, quality: 'good', xp: 10 }
        ]
      }
    }
  },

  // =====================================================
  // BACKEND ENGINEER - MEDIUM: Payment Processing Failures
  // =====================================================
  {
    id: 'be-medium-1',
    title: 'Payment Processing Failures',
    description: 'Payment success rate drops under load. Multiple services involved.',
    role: 'Backend Engineer',
    difficulty: 'medium',
    root_step_id: 'be-med-1-step-1',
    steps: {
      'be-med-1-step-1': {
        id: 'be-med-1-step-1',
        context: 'Payment success rate drops under load.',
        allowedCommands: ['top', 'cat logs/api.log'],
        options: [
          { id: 'be-med-1-opt-1a', text: 'Restart payment service', next_step_id: 'be-med-1-step-2a', quality: 'risky', xp: 5 },
          { id: 'be-med-1-opt-1b', text: 'Inspect logs', next_step_id: 'be-med-1-step-2b', quality: 'good', xp: 15 },
          { id: 'be-med-1-opt-1c', text: 'Disable retries', next_step_id: 'be-med-1-step-2a', quality: 'bad', xp: -10 }
        ]
      },
      'be-med-1-step-2a': {
        id: 'be-med-1-step-2a',
        context: "Restart doesn't fix failures.",
        allowedCommands: ['cat logs/payment.log', 'curl fraud-service/health'],
        options: [
          { id: 'be-med-1-opt-2a1', text: 'Inspect downstream services', next_step_id: 'be-med-1-step-3', quality: 'good', xp: 15 },
          { id: 'be-med-1-opt-2a2', text: 'Restart again', next_step_id: 'be-med-1-step-3', quality: 'bad', xp: -10 }
        ]
      },
      'be-med-1-step-2b': {
        id: 'be-med-1-step-2b',
        context: 'Logs show timeout from fraud service.',
        allowedCommands: ['cat logs/payment.log', 'curl fraud-service/health'],
        options: [
          { id: 'be-med-1-opt-2b1', text: 'Increase timeout', next_step_id: 'be-med-1-step-3', quality: 'risky', xp: 8 },
          { id: 'be-med-1-opt-2b2', text: 'Investigate fraud service', next_step_id: 'be-med-1-step-3', quality: 'good', xp: 18 }
        ]
      },
      'be-med-1-step-3': {
        id: 'be-med-1-step-3',
        context: 'Fraud service DB overloaded.',
        allowedCommands: ['cat logs/db.log', 'explain analyze SELECT ...'],
        options: [
          { id: 'be-med-1-opt-3a', text: 'Optimize queries', next_step_id: 'be-med-1-step-4', quality: 'good', xp: 20 },
          { id: 'be-med-1-opt-3b', text: 'Add rate limits', next_step_id: 'be-med-1-step-4', quality: 'good', xp: 18 }
        ]
      },
      'be-med-1-step-4': {
        id: 'be-med-1-step-4',
        context: 'Payment success improves.',
        allowedCommands: ['top', 'tail -f logs/payment.log'],
        options: [
          { id: 'be-med-1-opt-4a', text: 'Monitor closely', next_step_id: 'be-med-1-step-5', quality: 'good', xp: 15 },
          { id: 'be-med-1-opt-4b', text: 'Declare resolved', next_step_id: 'be-med-1-step-5', quality: 'risky', xp: 5 }
        ]
      },
      'be-med-1-step-5': {
        id: 'be-med-1-step-5',
        context: 'Hidden failures reappear.',
        allowedCommands: [],
        options: [
          { id: 'be-med-1-opt-5a', text: 'Roll back changes', next_step_id: 'be-med-1-step-6', quality: 'risky', xp: 8 },
          { id: 'be-med-1-opt-5b', text: 'Tune further', next_step_id: 'be-med-1-step-6', quality: 'good', xp: 18 }
        ]
      },
      'be-med-1-step-6': {
        id: 'be-med-1-step-6',
        context: 'System stabilizes.',
        allowedCommands: [],
        options: [
          { id: 'be-med-1-opt-6a', text: 'Complete evaluation', next_step_id: null, quality: 'good', xp: 15 }
        ]
      }
    }
  },

  // =====================================================
  // BACKEND ENGINEER - HARD: Distributed Transaction Inconsistency
  // =====================================================
  {
    id: 'be-hard-1',
    title: 'Distributed Transaction Inconsistency',
    description: 'Orders show inconsistent states across services. Complex distributed system issue.',
    role: 'Backend Engineer',
    difficulty: 'hard',
    root_step_id: 'be-hard-1-step-1',
    steps: {
      'be-hard-1-step-1': {
        id: 'be-hard-1-step-1',
        context: 'Orders show inconsistent states across services.',
        options: [
          { id: 'be-hard-1-opt-1a', text: 'Restart services', next_step_id: 'be-hard-1-step-2a', quality: 'bad', xp: -5 },
          { id: 'be-hard-1-opt-1b', text: 'Inspect event logs', next_step_id: 'be-hard-1-step-2b', quality: 'good', xp: 20 },
          { id: 'be-hard-1-opt-1c', text: 'Block new orders', next_step_id: 'be-hard-1-step-2b', quality: 'risky', xp: 10 }
        ]
      },
      'be-hard-1-step-2a': {
        id: 'be-hard-1-step-2a',
        context: 'Restart causes partial data loss.',
        options: [
          { id: 'be-hard-1-opt-2a1', text: 'Investigate message queue', next_step_id: 'be-hard-1-step-3', quality: 'good', xp: 18 },
          { id: 'be-hard-1-opt-2a2', text: 'Roll back deployment', next_step_id: 'be-hard-1-step-3', quality: 'risky', xp: 10 }
        ]
      },
      'be-hard-1-step-2b': {
        id: 'be-hard-1-step-2b',
        context: 'Event logs show duplicate messages.',
        options: [
          { id: 'be-hard-1-opt-2b1', text: 'Deduplicate consumers', next_step_id: 'be-hard-1-step-3', quality: 'good', xp: 22 },
          { id: 'be-hard-1-opt-2b2', text: 'Increase retries', next_step_id: 'be-hard-1-step-3', quality: 'bad', xp: -10 }
        ]
      },
      'be-hard-1-step-3': {
        id: 'be-hard-1-step-3',
        context: 'Saga rollback failures detected.',
        options: [
          { id: 'be-hard-1-opt-3a', text: 'Patch rollback logic', next_step_id: 'be-hard-1-step-4', quality: 'good', xp: 25 },
          { id: 'be-hard-1-opt-3b', text: 'Disable compensation', next_step_id: 'be-hard-1-step-4', quality: 'bad', xp: -15 }
        ]
      },
      'be-hard-1-step-4': {
        id: 'be-hard-1-step-4',
        context: 'Order states slowly normalize.',
        options: [
          { id: 'be-hard-1-opt-4a', text: 'Run reconciliation', next_step_id: 'be-hard-1-step-5', quality: 'good', xp: 20 },
          { id: 'be-hard-1-opt-4b', text: 'Declare success', next_step_id: 'be-hard-1-step-5', quality: 'bad', xp: -10 }
        ]
      },
      'be-hard-1-step-5': {
        id: 'be-hard-1-step-5',
        context: 'Reconciliation exposes corrupt records.',
        options: [
          { id: 'be-hard-1-opt-5a', text: 'Manual fix', next_step_id: 'be-hard-1-step-6', quality: 'risky', xp: 10 },
          { id: 'be-hard-1-opt-5b', text: 'Automated script', next_step_id: 'be-hard-1-step-6', quality: 'good', xp: 22 }
        ]
      },
      'be-hard-1-step-6': {
        id: 'be-hard-1-step-6',
        context: 'System stabilizes.',
        options: [
          { id: 'be-hard-1-opt-6a', text: 'Final review', next_step_id: 'be-hard-1-step-7', quality: 'good', xp: 15 }
        ]
      },
      'be-hard-1-step-7': {
        id: 'be-hard-1-step-7',
        context: 'Incident closed.',
        options: [
          { id: 'be-hard-1-opt-7a', text: 'Complete evaluation', next_step_id: null, quality: 'good', xp: 10 }
        ]
      }
    }
  },

  // =====================================================
  // DEVOPS ENGINEER - EASY: CI Pipeline Failure
  // =====================================================
  {
    id: 'do-easy-1',
    title: 'CI Pipeline Failure',
    description: 'Pipeline fails during build. Quick fix needed.',
    role: 'DevOps Engineer',
    difficulty: 'easy',
    root_step_id: 'do-easy-1-step-1',
    steps: {
      'do-easy-1-step-1': {
        id: 'do-easy-1-step-1',
        context: 'Pipeline fails during build.',
        options: [
          { id: 'do-easy-1-opt-1a', text: 'Check logs', next_step_id: 'do-easy-1-step-2', quality: 'good', xp: 15 },
          { id: 'do-easy-1-opt-1b', text: 'Retry build', next_step_id: 'do-easy-1-step-2', quality: 'risky', xp: 5 }
        ]
      },
      'do-easy-1-step-2': {
        id: 'do-easy-1-step-2',
        context: 'Logs show missing env vars.',
        options: [
          { id: 'do-easy-1-opt-2a', text: 'Fix env vars', next_step_id: 'do-easy-1-step-3', quality: 'good', xp: 20 },
          { id: 'do-easy-1-opt-2b', text: 'Hardcode secrets', next_step_id: 'do-easy-1-step-3', quality: 'bad', xp: -15 }
        ]
      },
      'do-easy-1-step-3': {
        id: 'do-easy-1-step-3',
        context: 'Build succeeds.',
        options: [
          { id: 'do-easy-1-opt-3a', text: 'Audit pipeline', next_step_id: 'do-easy-1-step-4', quality: 'good', xp: 15 },
          { id: 'do-easy-1-opt-3b', text: 'Deploy immediately', next_step_id: 'do-easy-1-step-4', quality: 'risky', xp: 8 }
        ]
      },
      'do-easy-1-step-4': {
        id: 'do-easy-1-step-4',
        context: 'Deployment stable.',
        options: [
          { id: 'do-easy-1-opt-4a', text: 'Add validation', next_step_id: 'do-easy-1-step-5', quality: 'good', xp: 15 },
          { id: 'do-easy-1-opt-4b', text: 'Close ticket', next_step_id: 'do-easy-1-step-5', quality: 'risky', xp: 5 }
        ]
      },
      'do-easy-1-step-5': {
        id: 'do-easy-1-step-5',
        context: 'Pipeline stable.',
        options: [
          { id: 'do-easy-1-opt-5a', text: 'Complete evaluation', next_step_id: null, quality: 'good', xp: 10 }
        ]
      }
    }
  },

  // =====================================================
  // DEVOPS ENGINEER - MEDIUM: Deployment Rollback Loop
  // =====================================================
  {
    id: 'do-medium-1',
    title: 'Deployment Rollback Loop',
    description: 'Deployments repeatedly auto-rollback. Something is wrong with health checks.',
    role: 'DevOps Engineer',
    difficulty: 'medium',
    root_step_id: 'do-med-1-step-1',
    steps: {
      'do-med-1-step-1': {
        id: 'do-med-1-step-1',
        context: 'Deployments repeatedly auto-rollback.',
        options: [
          { id: 'do-med-1-opt-1a', text: 'Inspect health checks', next_step_id: 'do-med-1-step-2', quality: 'good', xp: 18 },
          { id: 'do-med-1-opt-1b', text: 'Disable rollback', next_step_id: 'do-med-1-step-2', quality: 'bad', xp: -10 }
        ]
      },
      'do-med-1-step-2': {
        id: 'do-med-1-step-2',
        context: 'Health checks too aggressive.',
        options: [
          { id: 'do-med-1-opt-2a', text: 'Tune thresholds', next_step_id: 'do-med-1-step-3', quality: 'good', xp: 20 },
          { id: 'do-med-1-opt-2b', text: 'Ignore failures', next_step_id: 'do-med-1-step-3', quality: 'bad', xp: -12 }
        ]
      },
      'do-med-1-step-3': {
        id: 'do-med-1-step-3',
        context: 'Deploy succeeds but latency increases.',
        options: [
          { id: 'do-med-1-opt-3a', text: 'Monitor', next_step_id: 'do-med-1-step-4', quality: 'good', xp: 15 },
          { id: 'do-med-1-opt-3b', text: 'Roll back manually', next_step_id: 'do-med-1-step-4', quality: 'risky', xp: 8 }
        ]
      },
      'do-med-1-step-4': {
        id: 'do-med-1-step-4',
        context: 'Root cause found in startup script.',
        options: [
          { id: 'do-med-1-opt-4a', text: 'Fix script', next_step_id: 'do-med-1-step-5', quality: 'good', xp: 22 },
          { id: 'do-med-1-opt-4b', text: 'Delay deploy', next_step_id: 'do-med-1-step-5', quality: 'risky', xp: 10 }
        ]
      },
      'do-med-1-step-5': {
        id: 'do-med-1-step-5',
        context: 'Deploy stable.',
        options: [
          { id: 'do-med-1-opt-5a', text: 'Document fix', next_step_id: 'do-med-1-step-6', quality: 'good', xp: 15 }
        ]
      },
      'do-med-1-step-6': {
        id: 'do-med-1-step-6',
        context: 'System stable.',
        options: [
          { id: 'do-med-1-opt-6a', text: 'Complete evaluation', next_step_id: null, quality: 'good', xp: 10 }
        ]
      }
    }
  },

  // =====================================================
  // DEVOPS ENGINEER - HARD: Infrastructure Drift
  // =====================================================
  {
    id: 'do-hard-1',
    title: 'Infrastructure Drift',
    description: 'Prod behaves differently than staging. Infrastructure has drifted.',
    role: 'DevOps Engineer',
    difficulty: 'hard',
    root_step_id: 'do-hard-1-step-1',
    steps: {
      'do-hard-1-step-1': {
        id: 'do-hard-1-step-1',
        context: 'Prod behaves differently than staging.',
        options: [
          { id: 'do-hard-1-opt-1a', text: 'Compare configs', next_step_id: 'do-hard-1-step-2', quality: 'good', xp: 20 },
          { id: 'do-hard-1-opt-1b', text: 'Redeploy infra', next_step_id: 'do-hard-1-step-2', quality: 'risky', xp: 8 }
        ]
      },
      'do-hard-1-step-2': {
        id: 'do-hard-1-step-2',
        context: 'Terraform drift detected.',
        options: [
          { id: 'do-hard-1-opt-2a', text: 'Apply plan', next_step_id: 'do-hard-1-step-3', quality: 'good', xp: 22 },
          { id: 'do-hard-1-opt-2b', text: 'Ignore drift', next_step_id: 'do-hard-1-step-3', quality: 'bad', xp: -15 }
        ]
      },
      'do-hard-1-step-3': {
        id: 'do-hard-1-step-3',
        context: 'Unexpected service outage.',
        options: [
          { id: 'do-hard-1-opt-3a', text: 'Roll back infra', next_step_id: 'do-hard-1-step-4', quality: 'risky', xp: 12 },
          { id: 'do-hard-1-opt-3b', text: 'Hotfix config', next_step_id: 'do-hard-1-step-4', quality: 'good', xp: 20 }
        ]
      },
      'do-hard-1-step-4': {
        id: 'do-hard-1-step-4',
        context: 'Services partially recover.',
        options: [
          { id: 'do-hard-1-opt-4a', text: 'Audit infra', next_step_id: 'do-hard-1-step-5', quality: 'good', xp: 20 },
          { id: 'do-hard-1-opt-4b', text: 'Patch forward', next_step_id: 'do-hard-1-step-5', quality: 'risky', xp: 12 }
        ]
      },
      'do-hard-1-step-5': {
        id: 'do-hard-1-step-5',
        context: 'Hidden drift remains.',
        options: [
          { id: 'do-hard-1-opt-5a', text: 'Full redeploy', next_step_id: 'do-hard-1-step-6', quality: 'good', xp: 25 },
          { id: 'do-hard-1-opt-5b', text: 'Accept risk', next_step_id: 'do-hard-1-step-6', quality: 'bad', xp: -12 }
        ]
      },
      'do-hard-1-step-6': {
        id: 'do-hard-1-step-6',
        context: 'Infra stable.',
        options: [
          { id: 'do-hard-1-opt-6a', text: 'Final verification', next_step_id: 'do-hard-1-step-7', quality: 'good', xp: 15 }
        ]
      },
      'do-hard-1-step-7': {
        id: 'do-hard-1-step-7',
        context: 'Incident resolved.',
        options: [
          { id: 'do-hard-1-opt-7a', text: 'Complete evaluation', next_step_id: null, quality: 'good', xp: 10 }
        ]
      }
    }
  },

  // =====================================================
  // SRE - EASY: Memory Leak
  // =====================================================
  {
    id: 'sre-easy-1',
    title: 'Memory Leak',
    description: 'Memory usage steadily increases. Need to find and fix the leak.',
    role: 'Site Reliability Engineer',
    difficulty: 'easy',
    root_step_id: 'sre-easy-1-step-1',
    steps: {
      'sre-easy-1-step-1': {
        id: 'sre-easy-1-step-1',
        context: 'Memory usage steadily increases.',
        options: [
          { id: 'sre-easy-1-opt-1a', text: 'Restart service', next_step_id: 'sre-easy-1-step-2', quality: 'risky', xp: 5 },
          { id: 'sre-easy-1-opt-1b', text: 'Profile memory', next_step_id: 'sre-easy-1-step-2', quality: 'good', xp: 18 }
        ]
      },
      'sre-easy-1-step-2': {
        id: 'sre-easy-1-step-2',
        context: 'Profiling shows heap growth.',
        options: [
          { id: 'sre-easy-1-opt-2a', text: 'Inspect dump', next_step_id: 'sre-easy-1-step-3', quality: 'good', xp: 20 },
          { id: 'sre-easy-1-opt-2b', text: 'Scale nodes', next_step_id: 'sre-easy-1-step-3', quality: 'bad', xp: -10 }
        ]
      },
      'sre-easy-1-step-3': {
        id: 'sre-easy-1-step-3',
        context: 'Leak found in worker.',
        options: [
          { id: 'sre-easy-1-opt-3a', text: 'Patch code', next_step_id: 'sre-easy-1-step-4', quality: 'good', xp: 22 },
          { id: 'sre-easy-1-opt-3b', text: 'Restart workers', next_step_id: 'sre-easy-1-step-4', quality: 'risky', xp: 8 }
        ]
      },
      'sre-easy-1-step-4': {
        id: 'sre-easy-1-step-4',
        context: 'Memory stabilizes.',
        options: [
          { id: 'sre-easy-1-opt-4a', text: 'Add monitoring', next_step_id: 'sre-easy-1-step-5', quality: 'good', xp: 15 },
          { id: 'sre-easy-1-opt-4b', text: 'Close incident', next_step_id: 'sre-easy-1-step-5', quality: 'risky', xp: 5 }
        ]
      },
      'sre-easy-1-step-5': {
        id: 'sre-easy-1-step-5',
        context: 'Resolved.',
        options: [
          { id: 'sre-easy-1-opt-5a', text: 'Complete evaluation', next_step_id: null, quality: 'good', xp: 10 }
        ]
      }
    }
  },

  // =====================================================
  // SRE - MEDIUM: Alert Fatigue
  // =====================================================
  {
    id: 'sre-medium-1',
    title: 'Alert Fatigue',
    description: 'Engineers ignore alerts. Alert system needs tuning.',
    role: 'Site Reliability Engineer',
    difficulty: 'medium',
    root_step_id: 'sre-med-1-step-1',
    steps: {
      'sre-med-1-step-1': {
        id: 'sre-med-1-step-1',
        context: 'Engineers ignore alerts.',
        options: [
          { id: 'sre-med-1-opt-1a', text: 'Silence alerts', next_step_id: 'sre-med-1-step-2', quality: 'bad', xp: -12 },
          { id: 'sre-med-1-opt-1b', text: 'Review alert rules', next_step_id: 'sre-med-1-step-2', quality: 'good', xp: 18 }
        ]
      },
      'sre-med-1-step-2': {
        id: 'sre-med-1-step-2',
        context: 'Rules too sensitive.',
        options: [
          { id: 'sre-med-1-opt-2a', text: 'Tune thresholds', next_step_id: 'sre-med-1-step-3', quality: 'good', xp: 20 },
          { id: 'sre-med-1-opt-2b', text: 'Disable alerts', next_step_id: 'sre-med-1-step-3', quality: 'bad', xp: -15 }
        ]
      },
      'sre-med-1-step-3': {
        id: 'sre-med-1-step-3',
        context: 'Real incident missed.',
        options: [
          { id: 'sre-med-1-opt-3a', text: 'Escalate', next_step_id: 'sre-med-1-step-4', quality: 'good', xp: 18 },
          { id: 'sre-med-1-opt-3b', text: 'Patch quickly', next_step_id: 'sre-med-1-step-4', quality: 'risky', xp: 10 }
        ]
      },
      'sre-med-1-step-4': {
        id: 'sre-med-1-step-4',
        context: 'System recovers.',
        options: [
          { id: 'sre-med-1-opt-4a', text: 'Redesign alerts', next_step_id: 'sre-med-1-step-5', quality: 'good', xp: 22 },
          { id: 'sre-med-1-opt-4b', text: 'Move on', next_step_id: 'sre-med-1-step-5', quality: 'bad', xp: -10 }
        ]
      },
      'sre-med-1-step-5': {
        id: 'sre-med-1-step-5',
        context: 'Alerts stabilize.',
        options: [
          { id: 'sre-med-1-opt-5a', text: 'Document changes', next_step_id: 'sre-med-1-step-6', quality: 'good', xp: 15 }
        ]
      },
      'sre-med-1-step-6': {
        id: 'sre-med-1-step-6',
        context: 'Reliability restored.',
        options: [
          { id: 'sre-med-1-opt-6a', text: 'Complete evaluation', next_step_id: null, quality: 'good', xp: 10 }
        ]
      }
    }
  },

  // =====================================================
  // SRE - HARD: Cascading Failure
  // =====================================================
  {
    id: 'sre-hard-1',
    title: 'Cascading Failure',
    description: 'Minor service failure spreads across the system.',
    role: 'Site Reliability Engineer',
    difficulty: 'hard',
    root_step_id: 'sre-hard-1-step-1',
    steps: {
      'sre-hard-1-step-1': {
        id: 'sre-hard-1-step-1',
        context: 'Minor service failure spreads.',
        options: [
          { id: 'sre-hard-1-opt-1a', text: 'Isolate service', next_step_id: 'sre-hard-1-step-2', quality: 'good', xp: 20 },
          { id: 'sre-hard-1-opt-1b', text: 'Restart cluster', next_step_id: 'sre-hard-1-step-2', quality: 'risky', xp: 8 }
        ]
      },
      'sre-hard-1-step-2': {
        id: 'sre-hard-1-step-2',
        context: 'Isolation partially works.',
        options: [
          { id: 'sre-hard-1-opt-2a', text: 'Rate limit traffic', next_step_id: 'sre-hard-1-step-3', quality: 'good', xp: 22 },
          { id: 'sre-hard-1-opt-2b', text: 'Scale infra', next_step_id: 'sre-hard-1-step-3', quality: 'risky', xp: 12 }
        ]
      },
      'sre-hard-1-step-3': {
        id: 'sre-hard-1-step-3',
        context: 'DB overwhelmed.',
        options: [
          { id: 'sre-hard-1-opt-3a', text: 'Shed load', next_step_id: 'sre-hard-1-step-4', quality: 'good', xp: 20 },
          { id: 'sre-hard-1-opt-3b', text: 'Add replicas', next_step_id: 'sre-hard-1-step-4', quality: 'risky', xp: 15 }
        ]
      },
      'sre-hard-1-step-4': {
        id: 'sre-hard-1-step-4',
        context: 'Recovery slow.',
        options: [
          { id: 'sre-hard-1-opt-4a', text: 'Roll back release', next_step_id: 'sre-hard-1-step-5', quality: 'risky', xp: 12 },
          { id: 'sre-hard-1-opt-4b', text: 'Patch live', next_step_id: 'sre-hard-1-step-5', quality: 'good', xp: 22 }
        ]
      },
      'sre-hard-1-step-5': {
        id: 'sre-hard-1-step-5',
        context: 'System stabilizes.',
        options: [
          { id: 'sre-hard-1-opt-5a', text: 'Monitor recovery', next_step_id: 'sre-hard-1-step-6', quality: 'good', xp: 18 }
        ]
      },
      'sre-hard-1-step-6': {
        id: 'sre-hard-1-step-6',
        context: 'Post-incident review needed.',
        options: [
          { id: 'sre-hard-1-opt-6a', text: 'Conduct review', next_step_id: 'sre-hard-1-step-7', quality: 'good', xp: 20 }
        ]
      },
      'sre-hard-1-step-7': {
        id: 'sre-hard-1-step-7',
        context: 'Resolved.',
        options: [
          { id: 'sre-hard-1-opt-7a', text: 'Complete evaluation', next_step_id: null, quality: 'good', xp: 10 }
        ]
      }
    }
  },

  // =====================================================
  // FRONTEND ENGINEER - EASY: Broken UI Release
  // =====================================================
  {
    id: 'fe-easy-1',
    title: 'Broken UI Release',
    description: 'UI breaks after release. Need to fix quickly.',
    role: 'Frontend Engineer',
    difficulty: 'easy',
    root_step_id: 'fe-easy-1-step-1',
    steps: {
      'fe-easy-1-step-1': {
        id: 'fe-easy-1-step-1',
        context: 'UI breaks after release.',
        options: [
          { id: 'fe-easy-1-opt-1a', text: 'Debug locally', next_step_id: 'fe-easy-1-step-2', quality: 'good', xp: 15 },
          { id: 'fe-easy-1-opt-1b', text: 'Roll back', next_step_id: 'fe-easy-1-step-2', quality: 'risky', xp: 8 }
        ]
      },
      'fe-easy-1-step-2': {
        id: 'fe-easy-1-step-2',
        context: 'State mismatch found.',
        options: [
          { id: 'fe-easy-1-opt-2a', text: 'Fix state', next_step_id: 'fe-easy-1-step-3', quality: 'good', xp: 20 },
          { id: 'fe-easy-1-opt-2b', text: 'Hotfix CSS', next_step_id: 'fe-easy-1-step-3', quality: 'bad', xp: -8 }
        ]
      },
      'fe-easy-1-step-3': {
        id: 'fe-easy-1-step-3',
        context: 'UI restored.',
        options: [
          { id: 'fe-easy-1-opt-3a', text: 'Add tests', next_step_id: 'fe-easy-1-step-4', quality: 'good', xp: 18 },
          { id: 'fe-easy-1-opt-3b', text: 'Close issue', next_step_id: 'fe-easy-1-step-4', quality: 'risky', xp: 5 }
        ]
      },
      'fe-easy-1-step-4': {
        id: 'fe-easy-1-step-4',
        context: 'Resolved.',
        options: [
          { id: 'fe-easy-1-opt-4a', text: 'Complete evaluation', next_step_id: null, quality: 'good', xp: 10 }
        ]
      }
    }
  },

  // =====================================================
  // FRONTEND ENGINEER - MEDIUM: Performance Regression
  // =====================================================
  {
    id: 'fe-medium-1',
    title: 'Performance Regression',
    description: 'App feels sluggish after latest update.',
    role: 'Frontend Engineer',
    difficulty: 'medium',
    root_step_id: 'fe-med-1-step-1',
    steps: {
      'fe-med-1-step-1': {
        id: 'fe-med-1-step-1',
        context: 'App feels sluggish.',
        options: [
          { id: 'fe-med-1-opt-1a', text: 'Profile performance', next_step_id: 'fe-med-1-step-2', quality: 'good', xp: 18 },
          { id: 'fe-med-1-opt-1b', text: 'Increase bundle cache', next_step_id: 'fe-med-1-step-2', quality: 'risky', xp: 8 }
        ]
      },
      'fe-med-1-step-2': {
        id: 'fe-med-1-step-2',
        context: 'Large bundle detected.',
        options: [
          { id: 'fe-med-1-opt-2a', text: 'Code split', next_step_id: 'fe-med-1-step-3', quality: 'good', xp: 22 },
          { id: 'fe-med-1-opt-2b', text: 'Ignore warnings', next_step_id: 'fe-med-1-step-3', quality: 'bad', xp: -12 }
        ]
      },
      'fe-med-1-step-3': {
        id: 'fe-med-1-step-3',
        context: 'Performance improves.',
        options: [
          { id: 'fe-med-1-opt-3a', text: 'Add monitoring', next_step_id: 'fe-med-1-step-4', quality: 'good', xp: 18 },
          { id: 'fe-med-1-opt-3b', text: 'Ship fix', next_step_id: 'fe-med-1-step-4', quality: 'risky', xp: 10 }
        ]
      },
      'fe-med-1-step-4': {
        id: 'fe-med-1-step-4',
        context: 'Users still complain.',
        options: [
          { id: 'fe-med-1-opt-4a', text: 'Investigate more', next_step_id: 'fe-med-1-step-5', quality: 'good', xp: 20 },
          { id: 'fe-med-1-opt-4b', text: 'Close issue', next_step_id: 'fe-med-1-step-5', quality: 'bad', xp: -10 }
        ]
      },
      'fe-med-1-step-5': {
        id: 'fe-med-1-step-5',
        context: 'Resolved.',
        options: [
          { id: 'fe-med-1-opt-5a', text: 'Complete evaluation', next_step_id: null, quality: 'good', xp: 15 }
        ]
      }
    }
  },

  // =====================================================
  // FRONTEND ENGINEER - HARD: Hydration Mismatch
  // =====================================================
  {
    id: 'fe-hard-1',
    title: 'Hydration Mismatch',
    description: 'SSR hydration errors reported. Complex React issue.',
    role: 'Frontend Engineer',
    difficulty: 'hard',
    root_step_id: 'fe-hard-1-step-1',
    steps: {
      'fe-hard-1-step-1': {
        id: 'fe-hard-1-step-1',
        context: 'SSR hydration errors reported.',
        options: [
          { id: 'fe-hard-1-opt-1a', text: 'Disable SSR', next_step_id: 'fe-hard-1-step-2', quality: 'bad', xp: -10 },
          { id: 'fe-hard-1-opt-1b', text: 'Debug mismatch', next_step_id: 'fe-hard-1-step-2', quality: 'good', xp: 20 }
        ]
      },
      'fe-hard-1-step-2': {
        id: 'fe-hard-1-step-2',
        context: 'Mismatch due to dynamic data.',
        options: [
          { id: 'fe-hard-1-opt-2a', text: 'Stabilize render', next_step_id: 'fe-hard-1-step-3', quality: 'good', xp: 22 },
          { id: 'fe-hard-1-opt-2b', text: 'Suppress warnings', next_step_id: 'fe-hard-1-step-3', quality: 'bad', xp: -12 }
        ]
      },
      'fe-hard-1-step-3': {
        id: 'fe-hard-1-step-3',
        context: 'Errors reduced.',
        options: [
          { id: 'fe-hard-1-opt-3a', text: 'Add guards', next_step_id: 'fe-hard-1-step-4', quality: 'good', xp: 20 },
          { id: 'fe-hard-1-opt-3b', text: 'Ship workaround', next_step_id: 'fe-hard-1-step-4', quality: 'risky', xp: 12 }
        ]
      },
      'fe-hard-1-step-4': {
        id: 'fe-hard-1-step-4',
        context: 'Edge cases remain.',
        options: [
          { id: 'fe-hard-1-opt-4a', text: 'Refactor', next_step_id: 'fe-hard-1-step-5', quality: 'good', xp: 25 },
          { id: 'fe-hard-1-opt-4b', text: 'Ignore', next_step_id: 'fe-hard-1-step-5', quality: 'bad', xp: -15 }
        ]
      },
      'fe-hard-1-step-5': {
        id: 'fe-hard-1-step-5',
        context: 'App stable.',
        options: [
          { id: 'fe-hard-1-opt-5a', text: 'Final testing', next_step_id: 'fe-hard-1-step-6', quality: 'good', xp: 18 }
        ]
      },
      'fe-hard-1-step-6': {
        id: 'fe-hard-1-step-6',
        context: 'Resolved.',
        options: [
          { id: 'fe-hard-1-opt-6a', text: 'Complete evaluation', next_step_id: null, quality: 'good', xp: 15 }
        ]
      }
    }
  },

  // =====================================================
  // SECURITY ENGINEER - EASY: Suspicious Login
  // =====================================================
  {
    id: 'sec-easy-1',
    title: 'Suspicious Login',
    description: 'Multiple failed logins detected. Potential security breach.',
    role: 'Security Engineer',
    difficulty: 'easy',
    root_step_id: 'sec-easy-1-step-1',
    steps: {
      'sec-easy-1-step-1': {
        id: 'sec-easy-1-step-1',
        context: 'Multiple failed logins detected.',
        options: [
          { id: 'sec-easy-1-opt-1a', text: 'Block IP', next_step_id: 'sec-easy-1-step-2', quality: 'good', xp: 15 },
          { id: 'sec-easy-1-opt-1b', text: 'Investigate account', next_step_id: 'sec-easy-1-step-2', quality: 'good', xp: 18 }
        ]
      },
      'sec-easy-1-step-2': {
        id: 'sec-easy-1-step-2',
        context: 'Account compromised.',
        options: [
          { id: 'sec-easy-1-opt-2a', text: 'Reset password', next_step_id: 'sec-easy-1-step-3', quality: 'good', xp: 20 },
          { id: 'sec-easy-1-opt-2b', text: 'Ignore activity', next_step_id: 'sec-easy-1-step-3', quality: 'bad', xp: -15 }
        ]
      },
      'sec-easy-1-step-3': {
        id: 'sec-easy-1-step-3',
        context: 'Access secured.',
        options: [
          { id: 'sec-easy-1-opt-3a', text: 'Audit logs', next_step_id: 'sec-easy-1-step-4', quality: 'good', xp: 18 },
          { id: 'sec-easy-1-opt-3b', text: 'Close incident', next_step_id: 'sec-easy-1-step-4', quality: 'risky', xp: 5 }
        ]
      },
      'sec-easy-1-step-4': {
        id: 'sec-easy-1-step-4',
        context: 'Resolved.',
        options: [
          { id: 'sec-easy-1-opt-4a', text: 'Complete evaluation', next_step_id: null, quality: 'good', xp: 10 }
        ]
      }
    }
  },

  // =====================================================
  // SECURITY ENGINEER - MEDIUM: API Key Exposure
  // =====================================================
  {
    id: 'sec-medium-1',
    title: 'API Key Exposure',
    description: 'API key found in public repository.',
    role: 'Security Engineer',
    difficulty: 'medium',
    root_step_id: 'sec-med-1-step-1',
    steps: {
      'sec-med-1-step-1': {
        id: 'sec-med-1-step-1',
        context: 'API key found in repo.',
        options: [
          { id: 'sec-med-1-opt-1a', text: 'Rotate key', next_step_id: 'sec-med-1-step-2', quality: 'good', xp: 20 },
          { id: 'sec-med-1-opt-1b', text: 'Remove repo', next_step_id: 'sec-med-1-step-2', quality: 'bad', xp: -10 }
        ]
      },
      'sec-med-1-step-2': {
        id: 'sec-med-1-step-2',
        context: 'Traffic spike detected.',
        options: [
          { id: 'sec-med-1-opt-2a', text: 'Restrict access', next_step_id: 'sec-med-1-step-3', quality: 'good', xp: 22 },
          { id: 'sec-med-1-opt-2b', text: 'Monitor only', next_step_id: 'sec-med-1-step-3', quality: 'risky', xp: 8 }
        ]
      },
      'sec-med-1-step-3': {
        id: 'sec-med-1-step-3',
        context: 'Misuse stopped.',
        options: [
          { id: 'sec-med-1-opt-3a', text: 'Audit usage', next_step_id: 'sec-med-1-step-4', quality: 'good', xp: 18 },
          { id: 'sec-med-1-opt-3b', text: 'Close issue', next_step_id: 'sec-med-1-step-4', quality: 'risky', xp: 8 }
        ]
      },
      'sec-med-1-step-4': {
        id: 'sec-med-1-step-4',
        context: 'Security tightened.',
        options: [
          { id: 'sec-med-1-opt-4a', text: 'Document incident', next_step_id: 'sec-med-1-step-5', quality: 'good', xp: 15 }
        ]
      },
      'sec-med-1-step-5': {
        id: 'sec-med-1-step-5',
        context: 'Resolved.',
        options: [
          { id: 'sec-med-1-opt-5a', text: 'Complete evaluation', next_step_id: null, quality: 'good', xp: 10 }
        ]
      }
    }
  },

  // =====================================================
  // SECURITY ENGINEER - HARD: Supply Chain Attack
  // =====================================================
  {
    id: 'sec-hard-1',
    title: 'Supply Chain Attack',
    description: 'Suspicious dependency behavior detected. Critical security issue.',
    role: 'Security Engineer',
    difficulty: 'hard',
    root_step_id: 'sec-hard-1-step-1',
    steps: {
      'sec-hard-1-step-1': {
        id: 'sec-hard-1-step-1',
        context: 'Suspicious dependency behavior.',
        options: [
          { id: 'sec-hard-1-opt-1a', text: 'Roll back version', next_step_id: 'sec-hard-1-step-2', quality: 'good', xp: 20 },
          { id: 'sec-hard-1-opt-1b', text: 'Investigate package', next_step_id: 'sec-hard-1-step-2', quality: 'good', xp: 22 }
        ]
      },
      'sec-hard-1-step-2': {
        id: 'sec-hard-1-step-2',
        context: 'Malicious code confirmed.',
        options: [
          { id: 'sec-hard-1-opt-2a', text: 'Patch immediately', next_step_id: 'sec-hard-1-step-3', quality: 'good', xp: 25 },
          { id: 'sec-hard-1-opt-2b', text: 'Isolate system', next_step_id: 'sec-hard-1-step-3', quality: 'good', xp: 23 }
        ]
      },
      'sec-hard-1-step-3': {
        id: 'sec-hard-1-step-3',
        context: 'Data exposure suspected.',
        options: [
          { id: 'sec-hard-1-opt-3a', text: 'Notify stakeholders', next_step_id: 'sec-hard-1-step-4', quality: 'good', xp: 22 },
          { id: 'sec-hard-1-opt-3b', text: 'Investigate quietly', next_step_id: 'sec-hard-1-step-4', quality: 'bad', xp: -12 }
        ]
      },
      'sec-hard-1-step-4': {
        id: 'sec-hard-1-step-4',
        context: 'Mitigation underway.',
        options: [
          { id: 'sec-hard-1-opt-4a', text: 'Harden pipeline', next_step_id: 'sec-hard-1-step-5', quality: 'good', xp: 25 },
          { id: 'sec-hard-1-opt-4b', text: 'Resume ops', next_step_id: 'sec-hard-1-step-5', quality: 'risky', xp: 12 }
        ]
      },
      'sec-hard-1-step-5': {
        id: 'sec-hard-1-step-5',
        context: 'System secured.',
        options: [
          { id: 'sec-hard-1-opt-5a', text: 'Forensic analysis', next_step_id: 'sec-hard-1-step-6', quality: 'good', xp: 20 }
        ]
      },
      'sec-hard-1-step-6': {
        id: 'sec-hard-1-step-6',
        context: 'Post-incident review.',
        options: [
          { id: 'sec-hard-1-opt-6a', text: 'Document lessons', next_step_id: 'sec-hard-1-step-7', quality: 'good', xp: 18 }
        ]
      },
      'sec-hard-1-step-7': {
        id: 'sec-hard-1-step-7',
        context: 'Resolved.',
        options: [
          { id: 'sec-hard-1-opt-7a', text: 'Complete evaluation', next_step_id: null, quality: 'good', xp: 15 }
        ]
      }
    }
  }
];

// Helper function to get scenario by ID
export const getScenarioById = (id) => {
  return SCENARIOS.find(s => s.id === id);
};

// Helper function to get scenarios with filters
export const getScenarios = (filters = {}) => {
  let filtered = [...SCENARIOS];
  
  if (filters.role) {
    filtered = filtered.filter(s => s.role === filters.role);
  }
  
  if (filters.difficulty) {
    filtered = filtered.filter(s => s.difficulty === filters.difficulty);
  }
  
  return filtered;
};

// Helper function to get step by ID for a scenario
export const getStepById = (scenarioId, stepId) => {
  const scenario = getScenarioById(scenarioId);
  if (!scenario) return null;
  return scenario.steps[stepId];
};
