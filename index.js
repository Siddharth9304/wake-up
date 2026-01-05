require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Defaults to localhost for development. Configure this for production.
const API_URL = process.env.BACKEND_URL || 'http://localhost:5000/api';
const API_URL1 = process.env.BACKEND_URL1;

const axiosClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
const axiosClient1 = axios.create({
  baseURL: API_URL1,
  headers: {
    'Content-Type': 'application/json',
  },
});

app.get("/api/wake-up", (req, res) => {
  return res.send("I am wake up");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

setInterval(async () => {
  try {
  const res = await axiosClient.get("/wake-up");
  console.log(res.data);
  const res1 = await axiosClient1.get("/wake-up");
  console.log(res1.data);
  } catch (err) {
    console.log(err);
  }
}, 300000) 