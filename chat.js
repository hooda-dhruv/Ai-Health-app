document.addEventListener('DOMContentLoaded', () => {
    const chatContainer = document.getElementById('chatContainer');
    const chatInput = document.getElementById('chatInput');
    const sendMsgBtn = document.getElementById('sendMsgBtn');
    const micBtn = document.getElementById('micBtn');

    // This counter will track the conversation steps
    let userMessageCount = 0;

    // --- Speech Recognition Setup ---
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition;

    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.lang = 'en-US';
        recognition.interimResults = false;

        recognition.onstart = () => {
            micBtn.classList.add('listening');
        };

        recognition.onend = () => {
            micBtn.classList.remove('listening');
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            chatInput.value = transcript;
            sendMessage(transcript);
        };

        micBtn.addEventListener('click', () => {
            if (micBtn.classList.contains('listening')) {
                recognition.stop();
            } else {
                recognition.start();
            }
        });
    } else {
        micBtn.style.display = 'none'; // Hide mic button if not supported
    }

    // --- Message Handling ---
    const addMessage = (text, sender) => {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('chat-message', `${sender}-message`);
        
        // Use innerHTML to allow for buttons
        messageDiv.innerHTML = text; 

        // If a button was added, attach an event listener
        const connectBtn = messageDiv.querySelector('.connect-btn');
        if (connectBtn) {
            connectBtn.addEventListener('click', () => {
                messageDiv.innerHTML = "Great! Connecting you now...";
                window.location.href = 'videocall.html';
            });
        }

        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight; // Auto-scroll to bottom
    };

    const sendMessage = (message) => {
        if (!message.trim()) return;

        addMessage(message, 'user');
        userMessageCount++;

        chatInput.value = '';
        chatInput.style.height = 'auto'; // Reset textarea height

        // Simulate AI thinking
        setTimeout(() => {
            if (userMessageCount === 1) {
                // First AI response
                addMessage("I'm sorry to hear that. To help me understand, can you tell me how long you've been feeling this way?", 'ai');
            } else {
                // Second (and final) AI response, offering to connect
                const finalResponse = `Thank you for that information. For a proper diagnosis, it's best to speak with a doctor.<br><button class="connect-btn">Connect to a Doctor</button>`;
                addMessage(finalResponse, 'ai');
            }
        }, 1200); // A short delay to feel more natural
    };


    sendMsgBtn.addEventListener('click', () => sendMessage(chatInput.value));
    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage(chatInput.value);
        }
    });

    // Auto-resize textarea
    chatInput.addEventListener('input', () => {
        chatInput.style.height = 'auto';
        chatInput.style.height = `${chatInput.scrollHeight}px`;
    });

    // --- Initial Message on Page Load ---
    const startConversation = () => {
        const urlParams = new URLSearchParams(window.location.search);
        const symptom = urlParams.get('symptom');

        if (symptom) {
            const initialUserMessage = `I have a ${symptom}.`;
            addMessage(initialUserMessage, 'user');
            userMessageCount = 1; // This counts as the first message
            
            // AI gives its first response immediately
            setTimeout(() => {
                addMessage("I'm sorry to hear that. To help me understand, can you tell me how long you've been feeling this way?", 'ai');
            }, 1200);
        } else {
            // If the user comes to the chat page directly
            userMessageCount = 0;
            addMessage('Hello! How can I help you today? You can describe your symptoms below.', 'ai');
        }
    };

    startConversation();
});