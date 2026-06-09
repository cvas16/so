const chatBox = document.getElementById('chatBox');
const loader = document.getElementById('loader');

function toggleChat() {
    const popup = document.getElementById('chatPopup');
    if (!popup) return;
    popup.style.display = (popup.style.display === 'flex') ? 'none' : 'flex';
    if(popup.style.display === 'flex') document.getElementById('userInput')?.focus();
}

async function sendCustomMessage() {
    const input = document.getElementById('userInput');
    const text = input.value.trim();
    if(!text) return;
    
    addMessage(text, 'user');
    input.value = '';
    
    await fetchResponse(text);
}

function handleEnter(e) {
    if(e.key === 'Enter') sendCustomMessage();
}

async function fetchResponse(message) {
    if(loader) loader.style.display = 'block';
    try {
        const res = await fetch('/api/chat', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ message })
        });
        const data = await res.json();
        if(loader) loader.style.display = 'none';
        addMessage(data.reply, 'bot');
    } catch (err) {
        if(loader) loader.style.display = 'none';
        addMessage("Error de conexión.", 'bot');
    }
}

function addMessage(text, sender) {
    if(!chatBox) return;
    const div = document.createElement('div');
    div.className = `msg ${sender}`;
    div.innerHTML = text.replace(/\n/g, '<br>');
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}