import express from 'express';
const router = express.Router();
import path from 'path';
import { loginAuth, requireAuth, registerAuth, logout } from '../controllers/chat.js';


router.get('/', (req,res) => {
  res.render('login');
});

router.post('/', loginAuth, (req,res) => {
  res.redirect('/salaChats');
});

router.get('/register', (req,res) => {
  res.render('register');
});

router.post('/register', registerAuth, (req,res) => {
  res.redirect('/');
});

router.get('/salaChats', requireAuth, (req,res) => {
  res.render('salaChats', { 
    username: req.session.username // ← ESTA LÍNEA ES CLAVE
  });
});

router.get('/chat', (req,res) => {
  res.render('chat', { 
    username: req.session.username,
    channelId: req.query.chatId
  });
});

router.post('/logout', logout);

export default router;