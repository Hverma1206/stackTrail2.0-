// Gemini API integration via backend for scenario evaluation
import { supabase } from './supabase.js'

const API_BASE = import.meta.env.VITE_API_URL

const getAuthHeaders = async () => {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) throw new Error('No session')
  return {
    'Authorization': `Bearer ${session.access_token}`,
    'Content-Type': 'application/json'
  }
}

export const evaluateScenarioWithGemini = async (scenarioInfo, decisionsHistory, totalXp, isFailed) => {
  try {
    const headers = await getAuthHeaders()
    
    const response = await fetch(`${API_BASE}/evaluation/evaluate`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        scenarioInfo,
        decisionsHistory,
        totalXp,
        isFailed
      })
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.message || 'Failed to evaluate scenario')
    }

    const data = await response.json()
    
    if (!data.success || !data.data.evaluation) {
      throw new Error('Invalid response from evaluation service')
    }

    return data.data.evaluation

  } catch (error) {
    console.error('Evaluation API error:', error)
    throw error
  }
}
