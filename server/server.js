const express = require('express');
const http = require('http');
require('dotenv').config();

//server setup
const app = express();
const server = http.createServer(app);
const { Server } = require('socket.io');
const cors = require('cors');


//middlewares
app.use(cors())

app.get('/', (req, res) => {
  res.send({ response: 'ok' });
});

const PORT = process.env.PORT || 5002;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});