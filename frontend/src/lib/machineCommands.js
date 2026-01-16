export const handleCommand = (command, machineState) => {
  const cmd = command.trim()
  const lower = cmd.toLowerCase()
  const parts = cmd.split(' ').filter(Boolean)
  const baseCmd = (parts[0] || '').toLowerCase()
  const args = parts.slice(1)
  const scenarioId = machineState?.scenarioFlags?.scenarioId
  const currentStepId = machineState?.scenarioFlags?.currentStepId
  const getAllLogs = () => [
    ...machineState.logs.api,
    ...machineState.logs.payment,
    ...machineState.logs.db,
    ...machineState.logs.system
  ]

  // System commands
  if (baseCmd === 'ls' || baseCmd === 'll') {
    const showAll = args.includes('-a') || args.includes('-la') || args.includes('-al')
    const long = baseCmd === 'll' || args.includes('-l') || args.includes('-la') || args.includes('-al')
    const files = [
      'var', 'log', 'etc', 'home', 'opt', 'tmp',
      'app.log', 'db.log', 'nginx.log', 'system.log',
      'config.yaml', 'README.md'
    ]
    const list = showAll ? ['.', '..', '.bashrc', '.env', ...files] : files
    if (!long) {
      return { type: 'output', content: list.join('  ') }
    }
    const longLines = list.map(name => {
      const isDir = !name.includes('.') && !name.endsWith('.log')
      const perms = isDir ? 'drwxr-xr-x' : '-rw-r--r--'
      return `${perms} 1 user user  ${Math.floor(Math.random() * 4096 + 512)} Jan 17 12:34 ${name}`
    })
    return { type: 'output', content: longLines.join('\n') }
  }

  if (baseCmd === 'cd') {
    return { type: 'output', content: '' }
  }

  if (baseCmd === 'mkdir') {
    return { type: 'output', content: '' }
  }

  if (baseCmd === 'touch') {
    return { type: 'output', content: '' }
  }

  if (baseCmd === 'echo') {
    return { type: 'output', content: args.join(' ') }
  }

  if (baseCmd === 'pwd') {
    return {
      type: 'output',
      content: '/home/user'
    }
  }

  if (baseCmd === 'whoami') {
    return {
      type: 'output',
      content: 'user'
    }
  }

  if (baseCmd === 'date') {
    return {
      type: 'output',
      content: new Date().toString()
    }
  }

  if (baseCmd === 'uptime') {
    return {
      type: 'output',
      content: `12:34:56 up 3 days, 14:23, 1 user, load average: ${(machineState.cpu / 100 * 4).toFixed(2)}, ${(machineState.cpu / 100 * 3).toFixed(2)}, ${(machineState.cpu / 100 * 2).toFixed(2)}`
    }
  }

  if (baseCmd === 'uname') {
    const flag = args[0]
    if (flag === '-a') {
      return { type: 'output', content: 'Linux brainwave-lab 6.6.12 #1 SMP PREEMPT x86_64 GNU/Linux' }
    }
    return { type: 'output', content: 'Linux' }
  }

  if (baseCmd === 'env' || baseCmd === 'printenv') {
    return {
      type: 'output',
      content: 'USER=user\nHOME=/home/user\nSHELL=/bin/bash\nPATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin'
    }
  }

  // Process monitoring
  if (baseCmd === 'top' || baseCmd === 'htop') {
    const dbWait = machineState.dbWaitMs ? `\nDB wait: ${machineState.dbWaitMs}ms` : ''
    const header = `Tasks: ${machineState.processes.length} total
%Cpu(s): ${machineState.cpu.toFixed(1)} us, 5.2 sy, 0.0 ni, ${(100 - machineState.cpu).toFixed(1)} id${
  scenarioId === 'be-medium-1' ? dbWait : ''
}
MiB Mem: ${(16384 * machineState.memory / 100).toFixed(0)} used, ${(16384 * (100 - machineState.memory) / 100).toFixed(0)} free

  PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND`

    const processes = machineState.processes.map(p => 
      `${String(p.pid).padEnd(5)} user      20   0  ${String(Math.floor(Math.random() * 1000 + 500)).padEnd(6)} ${String(Math.floor(p.mem * 160)).padEnd(6)} ${String(Math.floor(Math.random() * 100 + 50)).padEnd(6)} R  ${String(p.cpu).padEnd(5)} ${String(p.mem).padEnd(5)} 0:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}.${String(Math.floor(Math.random() * 100)).padStart(2, '0')} ${p.name}`
    ).join('\n')

    return {
      type: 'output',
      content: `${header}\n${processes}`
    }
  }

  if (baseCmd === 'ps') {
    if (args.includes('aux')) {
      const header = 'USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND'
      const lines = machineState.processes.map(p =>
        `user      ${String(p.pid).padEnd(4)} ${String(p.cpu).padEnd(4)} ${String(p.mem).padEnd(4)} ${String(Math.floor(Math.random() * 200000 + 50000)).padEnd(6)} ${String(Math.floor(p.mem * 1000)).padEnd(5)} ?        S    10:00   0:${String(Math.floor(Math.random() * 60)).padStart(2, '0')} ${p.name}`
      ).join('\n')
      return { type: 'output', content: `${header}\n${lines}` }
    }
    const header = '  PID TTY          TIME CMD'
    const processes = machineState.processes.map(p => 
      `${String(p.pid).padEnd(5)} pts/0    00:00:${String(Math.floor(Math.random() * 60)).padStart(2, '0')} ${p.name}`
    ).join('\n')

    return {
      type: 'output',
      content: `${header}\n${processes}`
    }
  }

  // Memory commands
  if (baseCmd === 'free') {
    const total = 16384
    const used = Math.floor(total * machineState.memory / 100)
    const free = total - used
    
    if (args.includes('-h')) {
      const usedGiB = (used / 1024).toFixed(1)
      const freeGiB = (free / 1024).toFixed(1)
      return {
        type: 'output',
        content: `              total        used        free      shared  buff/cache   available
Mem:           16Gi        ${usedGiB}Gi       ${freeGiB}Gi       124Mi       2.0Gi        ${(free / 1024 - 0.5).toFixed(1)}Gi
Swap:         2.0Gi       0.0Gi       2.0Gi`
      }
    }
    return {
      type: 'output',
      content: `              total        used        free      shared  buff/cache   available
Mem:          ${total}        ${used}        ${free}         124        2048        ${free - 500}
Swap:         2048          0        2048`
    }
  }

  // Disk commands
  if (baseCmd === 'df') {
    if (args.includes('-h')) {
      return {
        type: 'output',
        content: `Filesystem      Size  Used Avail Use% Mounted on
/dev/sda1        50G   ${Math.floor(50 * machineState.disk / 100)}G   ${Math.floor(50 * (100 - machineState.disk) / 100)}G  ${machineState.disk}% /
tmpfs           8.0G  512M  7.5G   7% /tmp`
      }
    }
    return {
      type: 'output',
      content: `Filesystem     1K-blocks    Used Available Use% Mounted on
/dev/sda1       51474912 ${Math.floor(51474912 * machineState.disk / 100)}  ${Math.floor(51474912 * (100 - machineState.disk) / 100)} ${machineState.disk}% /
tmpfs            8192000  524288   7667712   7% /tmp`
    }
  }

  // Log viewing
  if (baseCmd === 'cat' || baseCmd === 'tail' || baseCmd === 'head') {
    const target = args.find(a => !a.startsWith('-')) || ''
    const logType = target.includes('payment') ? 'payment' :
                    target.includes('api') ? 'api' :
                    target.includes('db') ? 'db' : 'system'
    
    const logs = machineState.logs[logType] || []
    let count = 20
    const nIndex = args.findIndex(a => a === '-n')
    if (nIndex !== -1 && args[nIndex + 1]) {
      const parsed = parseInt(args[nIndex + 1], 10)
      if (!Number.isNaN(parsed)) count = parsed
    }
    const displayLogs = baseCmd === 'tail' ? logs.slice(-count) : baseCmd === 'head' ? logs.slice(0, count) : logs
    if (baseCmd === 'tail' && args.includes('-f')) {
      return {
        type: 'output',
        content: `${displayLogs.join('\n')}\n==> waiting for new data <==`
      }
    }
    
    return {
      type: 'output',
      content: displayLogs.join('\n') || `No logs found`
    }
  }

  if (baseCmd === 'grep') {
    const flags = args.filter(a => a.startsWith('-'))
    const ignoreCase = flags.includes('-i')
    const pattern = args.find(a => !a.startsWith('-'))
    const logs = getAllLogs()
    const matches = logs.filter(log => {
      if (!pattern) return false
      return ignoreCase
        ? log.toLowerCase().includes(pattern.toLowerCase())
        : log.includes(pattern)
    })
    return {
      type: 'output',
      content: matches.join('\n') || `No matches found for "${pattern}"`
    }
  }

  if (baseCmd === 'journalctl') {
    const lines = getAllLogs().slice(-50)
    return { type: 'output', content: lines.join('\n') || 'No journal entries' }
  }

  if (baseCmd === 'dmesg') {
    return {
      type: 'output',
      content: '[    0.000000] Linux version 6.6.12 (builder@kernel)\n[    1.234567] ACPI: PM: Power Button [PWRF]\n[    5.678901] systemd: Started BrainWave Lab Services.'
    }
  }

  if (lower.startsWith('explain analyze select')) {
    if (scenarioId === 'be-medium-1' && currentStepId === 'be-med-1-step-3') {
      return {
        type: 'output',
        content: `Seq Scan on payments  (cost=0.00..431.00 rows=22000 width=64)\n  Filter: (status = 'PENDING')\n  Rows Removed by Filter: 120000\nPlanning Time: 1.2 ms\nExecution Time: 2450.6 ms\nHINT: Consider adding an index on payments(status, created_at).`
      }
    }
    return {
      type: 'output',
      content: 'Query plan: Seq Scan detected. Consider reviewing indexes.'
    }
  }

  if (baseCmd === 'select') {
    return {
      type: 'output',
      content: 'ERROR: Please run queries using `explain analyze SELECT ...` in this environment.'
    }
  }

  // Network commands
  if (baseCmd === 'netstat' || baseCmd === 'ss') {
    return {
      type: 'output',
      content: `Active Internet connections
Proto Recv-Q Send-Q Local Address           Foreign Address         State
tcp        0      0 0.0.0.0:8080            0.0.0.0:*               LISTEN
tcp        0      0 0.0.0.0:5432            0.0.0.0:*               LISTEN
tcp        0      0 0.0.0.0:6379            0.0.0.0:*               LISTEN
tcp        0    ${machineState.network.connections}    10.0.0.1:8080          10.0.0.2:54321          ESTABLISHED`
    }
  }

  if (baseCmd === 'ping') {
      if (baseCmd === 'ip' || baseCmd === 'ifconfig') {
        return {
          type: 'output',
          content: `eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500\n        inet 10.0.0.1  netmask 255.255.255.0  broadcast 10.0.0.255\nlo: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536\n        inet 127.0.0.1  netmask 255.0.0.0`
        }
      }

      if (baseCmd === 'curl' || baseCmd === 'wget') {
        const url = args[0] || 'http://localhost:8080/health'
        if (scenarioId === 'be-medium-1' && currentStepId?.startsWith('be-med-1-step-2') && url.includes('fraud-service')) {
          const latency = machineState?.scenarioFlags?.fraudLatencyMs || 850
          return {
            type: 'output',
            content: `HTTP/1.1 200 OK\nContent-Type: application/json\n\n{"status":"ok","latency_ms":${latency}}\nFetched ${url}`
          }
        }
        return {
          type: 'output',
          content: `HTTP/1.1 200 OK\nContent-Type: application/json\n\n{"status":"ok","latency_ms":${machineState.network.latency}}\nFetched ${url}`
        }
      }

      if (baseCmd === 'systemctl' || baseCmd === 'service') {
        const svc = args[1] || 'api-server'
        return {
          type: 'output',
          content: `${svc}.service - BrainWave Service\n   Loaded: loaded (/etc/systemd/system/${svc}.service)\n   Active: active (running) since 10:00; 2h ago`
        }
      }

      if (baseCmd === 'history') {
        return { type: 'output', content: '1  ls\n2  top\n3  tail /var/log/api.log' }
      }

      if (baseCmd === 'find') {
        const target = args[0] || '/var/log'
        return { type: 'output', content: `${target}/api.log\n${target}/db.log\n${target}/nginx.log` }
      }

      if (baseCmd === 'kill' || baseCmd === 'pkill') {
        return { type: 'output', content: '' }
      }

      if (baseCmd === 'export') {
        return { type: 'output', content: '' }
      }
    const target = parts[1] || 'localhost'
    return {
      type: 'output',
      content: `PING ${target} (127.0.0.1): 56 data bytes
64 bytes from 127.0.0.1: icmp_seq=0 ttl=64 time=${machineState.network.latency}ms
64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=${machineState.network.latency + Math.random() * 10}ms
--- ${target} ping statistics ---
2 packets transmitted, 2 packets received, 0.0% packet loss`
    }
  }

  // Help
  if (baseCmd === 'help' || baseCmd === '--help') {
    return {
      type: 'output',
      content: `Available commands:
System: ls, ll, cd, pwd, whoami, date, uptime, uname, env
Files: cat, head, tail, grep, find, touch, mkdir, echo
Processes: top, htop, ps, ps aux, kill, pkill
Resources: free, df
Logs: journalctl, dmesg
Network: netstat, ss, ip, ifconfig, ping, curl, wget
Services: systemctl status <name>, service status <name>
Queries: explain analyze SELECT ...
Utilities: clear, history, help`
    }
  }

  if (baseCmd === 'clear') {
    return {
      type: 'clear'
    }
  }

  // Unknown command
  return {
    type: 'error',
    content: `Command not found: ${baseCmd}. Type 'help' for available commands.`
  }
}
