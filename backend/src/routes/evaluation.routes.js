// Evaluation routes
import { Router } from 'express';
import { evaluateScenario } from '../controllers/evaluation.controller.js';
import verifyAuth from '../middleware/auth.Middleware.js';

const router = Router();

// POST /api/evaluation/evaluate - Evaluate scenario performance with AI
router.post('/evaluate', verifyAuth, evaluateScenario);

export default router;
