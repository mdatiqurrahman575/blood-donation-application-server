import express from 'express';
import { ChatbotControllers } from './chatbot.controller.js';

const router = express.Router();

router.post('/ask', ChatbotControllers.askChatbot);

export const ChatbotRoutes = router;
