import express from 'express';
import { protect } from '../middleware/auth.js';
import { predictStrength, batchPredict } from '../crypto/mlPredictor.js';
import { predictCipherStrengthWithLLM } from '../utils/geminiService.js';

const router = express.Router();

// POST /api/ml/predict
router.post('/predict', protect, async (req, res) => {
  try {
    const features = req.body;
    if (!features || typeof features !== 'object') return res.status(400).json({ error: 'Feature object required' });

    // If query mode=ml, use pure offline decision tree; otherwise use LLM with fallback
    const prediction = req.query.mode === 'ml'
      ? predictStrength(features)
      : await predictCipherStrengthWithLLM(features);

    res.json({ prediction, features });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/ml/batch-predict
router.post('/batch-predict', protect, async (req, res) => {
  try {
    const { featuresList } = req.body;
    if (!Array.isArray(featuresList)) return res.status(400).json({ error: 'featuresList array required' });
    const results = batchPredict(featuresList);
    res.json({ results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/ml/model-info
router.get('/model-info', protect, async (req, res) => {
  res.json({
    primaryModel: 'Google Gemini 3.8 Flash (LLM)',
    fallbackModel: 'Weighted Decision Tree Heuristic Classifier',
    features: ['entropy', 'avalancheEffect', 'npcr', 'uaci', 'correlation', 'keyLength', 'diffusionScore', 'rounds', 'matrixSize'],
    labels: ['Weak', 'Moderate', 'Strong', 'Very Strong'],
    version: '2.0.0',
    capabilities: [
      'Zero-shot cryptanalysis strength grading',
      'Natural-language vulnerability diagnosis',
      'Actionable parameter hardening recommendations',
      'Executive Markdown audit reports',
      'Interactive Copilot cryptographer assistant'
    ]
  });
});

export default router;

