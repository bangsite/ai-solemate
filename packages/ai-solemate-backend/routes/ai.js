import express from 'express';
import { getAISuggestion } from '../controllers/aiController.js';

const router = express.Router();

router.post('/suggestion', getAISuggestion);

export default router;