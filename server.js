const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  const messages = [
    "Moo! Wisdom is knowing when to speak and when to listen.",
    "Moo! The grass is always greener on the other side... until you get there.",
    "Moo! Don't worry, be happy!",
    "Moo! Life is too short to be serious all the time.",
    "Moo! Docker is magic!"
  ];
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  res.json({ message: randomMessage });
});

app.listen(port, () => {
  console.log(`Wisecow app listening at http://localhost:${port}`);
});
