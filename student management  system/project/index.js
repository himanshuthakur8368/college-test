const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));
.js
// Use routes
app.use('/', studentRoutes);


app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
