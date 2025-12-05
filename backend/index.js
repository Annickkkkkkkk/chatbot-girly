const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// endpoint POST /message
app.post('/message', (req,res)=>{
  const msg = (req.body && req.body.message) ? String(req.body.message) : '';
  const reply = generateReply(msg);
  res.json({reply});
});

// fonction pour répondre avec des messages girly
function generateReply(msg){
  const lower = msg.toLowerCase();
  if(!msg) return "Hein ? Tu as écrit quelque chose ? 💕";
  if(lower.includes('bonjour') || lower.includes('coucou')) return "Coucou ma belle ! Comment ça va ? 🌸";
  if(lower.includes('secret')) return "Chut 🤫 — ton secret est en sécurité dans mon petit coeur 💗";
  if(lower.includes('aide') || lower.includes('help')) return "Je peux papoter, raconter des blagues ou t'aider à organiser ta journée ✨";

  const replies = [
    "Ohlala, ça sent la paillette ✨",
    "Trop chou ! Raconte m'en plus 😍",
    "Hihi, je fonds comme un macaron 🥰"
  ];
  return replies[Math.floor(Math.random()*replies.length)];
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log(`Backend démarré sur :${PORT}`));

