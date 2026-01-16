// Evaluation controller for AI-powered scenario analysis
import { evaluateScenarioPerformance } from '../services/gemini.service.js';

export const evaluateScenario = async (req, res) => {
  try {
    const { scenarioInfo, decisionsHistory, totalXp, isFailed } = req.body;

    // Validate input
    if (!scenarioInfo || !decisionsHistory || typeof totalXp !== 'number') {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: scenarioInfo, decisionsHistory, totalXp'
      });
    }

    if (!Array.isArray(decisionsHistory) || decisionsHistory.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'decisionsHistory must be a non-empty array'
      });
    }

    // Call Gemini API for evaluation
    const evaluation = await evaluateScenarioPerformance(
      scenarioInfo,
      decisionsHistory,
      totalXp,
      isFailed || false
    );

    res.json({
      success: true,
      data: {
        evaluation
      }
    });

  } catch (error) {
    console.error('Evaluation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to evaluate scenario',
      error: error.message
    });
  }
};
