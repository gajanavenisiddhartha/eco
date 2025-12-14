import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Eco Value Hub API is running');
});

app.post('/api/contact', (req, res) => {
  const formData = req.body;
  console.log('Contact form submission:', formData);
  
  // Mock success response
  res.status(200).json({ success: true, message: 'Message received successfully' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
