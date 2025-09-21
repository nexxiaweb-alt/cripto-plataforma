const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

router.use((req,res,next)=>{
  const token = req.headers['authorization'];
  if(!token) return res.status(401).json({error:"No token"});
  try{
    const decoded = jwt.verify(token.split(' ')[1],process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  }catch(err){res.status(401).json({error:"Token inválido"});}
});

// Obtener info de usuario
router.get('/me', async (req,res)=>{
  const user = await User.findById(req.userId).select('-password');
  res.json(user);
});

// Actualizar saldo y historial
router.post('/ganar', async (req,res)=>{
  const {puntos,accion} = req.body;
  const user = await User.findById(req.userId);
  user.saldo += puntos;
  user.historial.unshift(accion);
  await user.save();
  res.json({saldo:user.saldo,historial:user.historial});
});

module.exports = router;
