import * as aiService from '../services/aiService.js';

const getAISuggestion = async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) return res.status(400).json({ error: 'Query is required' });

    const result = await aiService.getAISuggestion(query);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'AI suggestion error' });
  }
};

export { getAISuggestion };