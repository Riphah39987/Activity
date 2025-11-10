const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());

app.get('/api/info', (req, res) => {
  res.json({
    message: "Hello from Umer's DevOps backend!",
    features: [
      "Deployed on Minikube",
      "Node.js backend",
      "Connected to frontend"
    ]
  });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
