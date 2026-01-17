import { useEffect, useState, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
// import { api } from '../lib/api.js' // Commented out - using hardcoded data
import { getScenarioById, getStepById } from '../data/scenarios.js'
import { evaluateScenarioWithGemini } from '../lib/gemini.js'
import Loader from '../components/Loader.jsx'
import MachinePanel from '../components/MachinePanel.jsx'

const PlayScenario = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [totalXp, setTotalXp] = useState(0)
  const [badDecisionCount, setBadDecisionCount] = useState(0)
  const [currentStep, setCurrentStep] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [loadingNextStep, setLoadingNextStep] = useState(false)
  const [evaluatingWithAI, setEvaluatingWithAI] = useState(false)
  const [error, setError] = useState('')
  const [selectedOption, setSelectedOption] = useState(null)
  const [isComplete, setIsComplete] = useState(false)
  const [isFailed, setIsFailed] = useState(false)
  const [summary, setSummary] = useState(null)
  const [scenarioInfo, setScenarioInfo] = useState(null)
  const [decisionsHistory, setDecisionsHistory] = useState([])
  const [aiEvaluation, setAiEvaluation] = useState(null)

  const initializeScenario = useCallback(async () => {
    try {
      setLoading(true)
      setError('')
      
      // Commented out API calls - using hardcoded data
      // Get scenario info
      // const scenarioData = await api.getScenarioById(id)
      // setScenarioInfo(scenarioData.scenario)
      
      // Start scenario (will create or reset progress)
      // const startData = await api.startScenario(id)
      // setTotalXp(startData.data.progress.total_xp || 0)
      // setBadDecisionCount(startData.data.progress.bad_decision_count || 0)
      // setCurrentStep(startData.data.step)
      
      // Using hardcoded data instead
      const scenario = getScenarioById(id)
      if (!scenario) {
        setError('Scenario not found')
        return
      }
      
      setScenarioInfo(scenario)
      setTotalXp(0)
      setBadDecisionCount(0)
      setDecisionsHistory([])
      setAiEvaluation(null)
      
      // Get the root step
      const rootStep = scenario.steps[scenario.root_step_id]
      setCurrentStep(rootStep)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    initializeScenario()
  }, [initializeScenario])

  const handleSelectOption = async (optionId) => {
    if (submitting || !currentStep || loadingNextStep) return
    
    setSubmitting(true)
    
    try {
      // Using hardcoded logic instead of API
      const selectedOption = currentStep.options.find(opt => opt.id === optionId)
      if (!selectedOption) {
        setError('Invalid option selected')
        return
      }
      
      // Track this decision
      const decision = {
        stepId: currentStep.id,
        stepContext: currentStep.context,
        optionId: selectedOption.id,
        optionText: selectedOption.text,
        quality: selectedOption.quality,
        xpGained: selectedOption.xp
      }
      
      const updatedHistory = [...decisionsHistory, decision]
      setDecisionsHistory(updatedHistory)
      
      // Calculate XP and update stats silently
      const xpGained = selectedOption.xp
      const quality = selectedOption.quality
      const newTotalXp = totalXp + xpGained
      let newBadDecisionCount = badDecisionCount
      
      if (quality === 'bad') {
        newBadDecisionCount += 1
      }
      
      setTotalXp(newTotalXp)
      setBadDecisionCount(newBadDecisionCount)
      
      // Check if scenario should end
      const nextStepId = selectedOption.next_step_id
      
      if (!nextStepId || newBadDecisionCount >= 3) {
        // Scenario ended - evaluate with AI
        const isFailed = newBadDecisionCount >= 3
        
        // Calculate summary stats
        const goodDecisions = updatedHistory.filter(d => d.quality === 'good').length
        const riskyDecisions = updatedHistory.filter(d => d.quality === 'risky').length
        const badDecisions = updatedHistory.filter(d => d.quality === 'bad').length
        const totalDecisions = updatedHistory.length
        
        setIsComplete(true)
        setIsFailed(isFailed)
        setSummary({
          totalXp: newTotalXp,
          goodDecisions,
          riskyDecisions,
          badDecisions,
          totalDecisions
        })
        
        // Evaluate with Gemini AI
        setEvaluatingWithAI(true)
        try {
          const evaluation = await evaluateScenarioWithGemini(scenarioInfo, updatedHistory, newTotalXp, isFailed)
          setAiEvaluation(evaluation)
        } catch (err) {
          console.error('AI evaluation failed:', err)
          setAiEvaluation('AI evaluation unavailable at this time.')
        } finally {
          setEvaluatingWithAI(false)
        }
      } else {
        // Continue to next step with loading delay
        // Random delay between 0.8s and 1.3s
        const randomDelay = Math.random() * 500 + 800 // 800ms to 1300ms
        
        setLoadingNextStep(true)
        
        setTimeout(() => {
          // Get next step from scenario
          const nextStep = getStepById(id, nextStepId)
          setCurrentStep(nextStep)
          setSelectedOption(null)
          setLoadingNextStep(false)
        }, randomDelay)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <Loader />
  if (error) return (
    <div className="container mx-auto p-6 max-w-2xl mt-20">
      <div className="bg-red-900/20 border border-red-500/30 text-red-400 p-4 rounded">
        {error}
      </div>
    </div>
  )

  // Completion screen
  if (isComplete && summary) {
    return (
      <div className="container mx-auto p-6 max-w-4xl mt-20">
        <div className="bg-zinc-900/50 backdrop-blur-sm border border-white/10 p-10 rounded">
          <div className="text-center mb-8">
            {/* <div className="text-7xl mb-6">{isFailed ? '💔' : '🎉'}</div> */}
            <h1 className="text-4xl font-bold font-mono text-white mb-2">
              Scenario {isFailed ? 'Failed' : 'Complete'}<span className={isFailed ? 'text-red-500' : 'text-green-500'}>!</span>
            </h1>
            <p className="text-zinc-400">
              {isFailed ? 'Too many bad decisions. Try again!' : 'Congratulations on completing the scenario!'}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-zinc-800/50 border border-white/10 p-4 rounded text-center">
              <p className="text-zinc-400 text-xs font-mono mb-2">Total XP</p>
              <p className="text-3xl font-bold font-mono text-white">{summary.totalXp}</p>
            </div>
            <div className="bg-green-900/20 border border-green-500/30 p-4 rounded text-center">
              <p className="text-green-400 text-xs font-mono mb-2">Good</p>
              <p className="text-3xl font-bold font-mono text-white">{summary.goodDecisions}</p>
            </div>
            <div className="bg-yellow-900/20 border border-yellow-500/30 p-4 rounded text-center">
              <p className="text-yellow-400 text-xs font-mono mb-2">Risky</p>
              <p className="text-3xl font-bold font-mono text-white">{summary.riskyDecisions}</p>
            </div>
            <div className="bg-red-900/20 border border-red-500/30 p-4 rounded text-center">
              <p className="text-red-400 text-xs font-mono mb-2">Bad</p>
              <p className="text-3xl font-bold font-mono text-white">{summary.badDecisions}</p>
            </div>
          </div>

          {/* AI Evaluation Section */}
          <div className="bg-zinc-800/30 border border-green-500/20 p-6 rounded mb-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl"></span>
              <h3 className="text-xl font-bold font-mono text-white">Performance Analysis</h3>
            </div>
            
            {evaluatingWithAI ? (
              <div className="flex flex-col items-center justify-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mb-4"></div>
                <p className="text-zinc-400 font-mono text-sm animate-pulse">
                  Analyzing your decisions with AI...
                </p>
              </div>
            ) : aiEvaluation ? (
              <div className="prose prose-invert prose-sm max-w-none">
                <ReactMarkdown
                  components={{
                    h1: ({...props}) => <h1 className="text-2xl font-bold text-white mb-4 mt-6" {...props} />,
                    h2: ({...props}) => <h2 className="text-xl font-bold text-white mb-3 mt-5" {...props} />,
                    h3: ({...props}) => <h3 className="text-lg font-semibold text-white mb-2 mt-4" {...props} />,
                    p: ({...props}) => <p className="text-zinc-300 leading-relaxed mb-4" {...props} />,
                    ul: ({...props}) => <ul className="list-disc list-inside text-zinc-300 mb-4 space-y-2" {...props} />,
                    ol: ({...props}) => <ol className="list-decimal list-inside text-zinc-300 mb-4 space-y-2" {...props} />,
                    li: ({...props}) => <li className="text-zinc-300" {...props} />,
                    strong: ({...props}) => <strong className="font-bold text-white" {...props} />,
                    em: ({...props}) => <em className="italic text-zinc-200" {...props} />,
                    code: ({inline, ...props}) => 
                      inline 
                        ? <code className="bg-zinc-800 text-green-400 px-1.5 py-0.5 rounded text-sm font-mono" {...props} />
                        : <code className="block bg-zinc-800 text-green-400 p-3 rounded text-sm font-mono overflow-x-auto mb-4" {...props} />,
                    blockquote: ({...props}) => <blockquote className="border-l-4 border-green-500 pl-4 italic text-zinc-400 my-4" {...props} />,
                  }}
                >
                  {aiEvaluation}
                </ReactMarkdown>
              </div>
            ) : (
              <div className="text-zinc-500 italic">
                AI evaluation loading...
              </div>
            )}
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => navigate('/scenarios')}
              className="flex-1 bg-white text-black hover:bg-zinc-200 px-6 py-3 rounded font-mono font-bold transition-colors"
            >
              ← Back to Scenarios
            </button>
            <button
              onClick={initializeScenario}
              className="flex-1 bg-green-500 text-black hover:bg-green-600 px-6 py-3 rounded font-mono font-bold transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (!currentStep || !scenarioInfo) {
    return <div className="text-white p-4">Loading...</div>
  }

  return (
    <div className="fixed inset-0 mt-16 grid grid-cols-1 lg:grid-cols-2">
      {/* Left Panel - Scenario */}
      <div className="overflow-y-auto bg-[#0a0a0c] p-6">
        {/* Header with title */}
        <div className="mb-6 bg-zinc-900/30 backdrop-blur-sm border border-white/10 p-6 rounded">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold font-mono text-white">
                {scenarioInfo.title}<span className="text-green-500">_</span>
              </h1>
              <p className="text-zinc-500 text-sm mt-1 font-mono">Make wise decisions to succeed</p>
            </div>
            <div className={`px-4 py-2 rounded border ${badDecisionCount >= 2 ? 'bg-red-900/30 border-red-500/40' : 'bg-red-900/20 border-red-500/30'}`}>
              <p className="text-red-400 text-xs font-mono mb-1">Bad Decisions</p>
              <p className="text-xl font-bold font-mono text-white">{badDecisionCount}/3</p>
            </div>
          </div>
        </div>

        {/* Current Step */}
        <div className="bg-zinc-900/50 backdrop-blur-sm border border-white/10 p-8 rounded">
          {loadingNextStep ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-500 mb-6"></div>
              <p className="text-zinc-400 font-mono text-sm animate-pulse">
                Loading next step...
              </p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <div className="bg-zinc-800/30 p-6 rounded border border-white/5 mb-6">
                  <p className="text-zinc-200 text-lg leading-relaxed">{currentStep.context}</p>
                </div>
              </div>

              {/* Options */}
              <div className="space-y-4">
                <h3 className="text-sm font-mono font-bold text-zinc-500 uppercase tracking-wide mb-3">
                  Choose your action:
                </h3>
                {currentStep.options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => {
                      setSelectedOption(option.id)
                      handleSelectOption(option.id)
                    }}
                    disabled={submitting || selectedOption !== null}
                    className={`w-full text-left p-4 rounded border transition-all
                      ${selectedOption === option.id 
                        ? 'bg-green-900/30 border-green-500/50 text-white' 
                        : 'bg-zinc-800/50 border-white/10 text-zinc-300 hover:border-green-500/30 hover:bg-zinc-800/70'
                      }
                      ${submitting || selectedOption ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}
                    `}
                  >
                    <span className="font-mono">{option.text}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Right Panel - Machine */}
      <MachinePanel 
        scenarioInfo={scenarioInfo} 
        currentStep={currentStep} 
      />
    </div>
  )
}

export default PlayScenario