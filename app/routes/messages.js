import express from 'express';
const messages = express.Router();
import { getMessages, saveMessage } from '../controllers/messages.js';

messages
    .route("/messages")
    .get(getMessages)
    .post(saveMessage);

export default messages;