'use strict';
const express = require('express');
const router = express.Router();
const db = require('../db');
const { calculateQuote } = require('../services/pricing');
router.get('/vendors', (_req,res) => res.json(db.prepare('SELECT id,name,rating,reviews,price,min_guests AS min,tag,icon,description,inclusions AS includes FROM vendors ORDER BY rating DESC').all()));
router.get('/menu', (_req,res) => res.json(db.prepare('SELECT category,name,price,diet FROM menu_items ORDER BY category,name').all()));
router.post('/quotes', (req,res) => {
  try {
    const quote = calculateQuote(req.body || {});
    const eventType = String(req.body.eventType || 'Event').slice(0,80);
    const diet = String(req.body.diet || 'Veg').slice(0,30);
    db.prepare('INSERT INTO quotations(event_type,guests,diet,quote_json) VALUES(?,?,?,?)').run(eventType,quote.guests,diet,JSON.stringify(quote));
    res.status(201).json({ ok:true, quote });
  } catch (error) { res.status(400).json({ ok:false, error:error.message }); }
});
router.post('/tastings', (req,res) => {
  const { name,email,vendor,date } = req.body || {};
  if (typeof name !== 'string' || name.trim().length < 2 || name.length > 100) return res.status(400).json({error:'Name must be between 2 and 100 characters.'});
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return res.status(400).json({error:'Enter a valid email address.'});
  if (typeof vendor !== 'string' || vendor.length > 100) return res.status(400).json({error:'Choose a valid caterer.'});
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date < new Date().toISOString().slice(0,10)) return res.status(400).json({error:'Choose a future date.'});
  const result = db.prepare('INSERT INTO tasting_requests(name,email,vendor,date) VALUES(?,?,?,?)').run(name.trim(),email.trim(),vendor,date);
  res.status(201).json({ok:true,id:result.lastInsertRowid,message:'Tasting request saved.'});
});
router.get('/health', (_req,res) => res.json({status:'ok',service:'FeastFlow API'}));
module.exports = router;
