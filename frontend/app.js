const form = document.getElementById('chat-form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');

function addMessage(text, cls='bot'){
  const el = document.createElement('div');
  el.className = 'message ' + (cls === 'user' ? 'user' : 'bot');
  el.textContent = text;
  messages.appendChild(el);
  messages.scrollTop = messages.scrollHeight;
}

async function sendMessage(text){
  addMessage(text, 'user');
  try{
    const res = await fetch('http://localhost:3000/message',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({message:text})
    });
    const data = await res.json();
    addMessage(data.reply || "Désolée, je n'ai pas compris... 😿");
  }catch(e){
    addMessage("Erreur: impossible de joindre le serveur 😢");
  }
}

form.addEventListener('submit', e=>{
  e.preventDefault();
  const v = input.value.trim();
  if(!v) return;
  input.value='';
  sendMessage(v);
});

// message de bienvenue
addMessage("Coucou ! Je suis Bubble 🌸— ton petit chatbot girly. Dis-moi un secret 💕");

