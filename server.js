const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));

const talks = [
  {
    "title": "The Future of Artificial Intelligence",
    "speakers": ["Dr. Evelyn Reed"],
    "category": ["AI", "Machine Learning", "Future Tech"],
    "duration": "1 hour",
    "description": "A deep dive into the future of AI, exploring upcoming trends, challenges, and the potential impact on society."
  },
  {
    "title": "Building Scalable Web Applications",
    "speakers": ["John Smith", "Jane Doe"],
    "category": ["Web Development", "Scalability", "Architecture"],
    "duration": "1 hour",
    "description": "Learn the best practices for building web applications that can handle millions of users without breaking a sweat."
  },
  {
    "title": "Cybersecurity in a Post-Quantum World",
    "speakers": ["Dr. Alex Chen"],
    "category": ["Cybersecurity", "Quantum Computing", "Cryptography"],
    "duration": "1 hour",
    "description": "An overview of the threats quantum computing poses to current encryption methods and how we can prepare for a post-quantum world."
  },
  {
    "title": "The Art of UI/UX Design",
    "speakers": ["Maria Garcia"],
    "category": ["UI/UX", "Design", "User Experience"],
    "duration": "1 hour",
    "description": "Discover the principles of creating beautiful, intuitive, and user-friendly interfaces that users will love."
  },
  {
    "title": "Introduction to Blockchain and Cryptocurrencies",
    "speakers": ["Michael Lee"],
    "category": ["Blockchain", "Cryptocurrency", "Finance"],
    "duration": "1 hour",
    "description": "A beginner-friendly introduction to the world of blockchain and cryptocurrencies, explaining the technology and its potential applications."
  },
  {
    "title": "Data Science for Social Good",
    "speakers": ["Dr. David Kim", "Dr. Sarah Jones"],
    "category": ["Data Science", "Social Impact", "Ethics"],
    "duration": "1 hour",
    "description": "Explore how data science is being used to address some of the world's most pressing social and environmental problems."
  }
];

app.get('/api/talks', (req, res) => {
  res.json(talks);
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
