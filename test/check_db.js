require('dotenv').config();
const mongoose = require('mongoose');
const Food = require('../models/Food');

(async ()=>{
  try{
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to DB for check');
    const count = await Food.countDocuments();
    console.log('Food count:', count);
    const docs = await Food.find().limit(5).lean();
    console.log('Sample docs:', docs);
    await mongoose.disconnect();
  } catch (err){
    console.error('DB check error:', err.message);
    process.exit(1);
  }
})();