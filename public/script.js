// DOM Elements
const usernameModal = document.getElementById('usernameModal');
const usernameInput = document.getElementById('usernameInput');
const joinButton = document.getElementById('joinButton');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const messagesContainer = document.getElementById('messagesContainer');
const usersList = document.getElementById('usersList');
const userCount = document.getElementById('userCount');
const connectionStatus = document.getElementById('connectionStatus');
const statusDot = connectionStatus.querySelector('.status-dot');
const statusText = connectionStatus.querySelector('.status-text');
const typingIndicator = document.getElementById('typingIndicator');
const charCount = document.getElementById('charCount');

// Global variables
let socket;
let currentUsername = '';
let typingTimeout;

// Initialize the application
function init() {
    showUsernameModal();
    setupEventListeners();
}

// Show username modal
function showUsernameModal() {
    usernameModal.style.display = 'flex';
    usernameInput.focus();
}

// Hide username modal
function hideUsernameModal() {
    usernameModal.style.display = 'none';
}

// Setup event listeners
function setupEventListeners() {
    // Username modal events
    joinButton.addEventListener('click', handleJoinChat);
    usernameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleJoinChat();
        }
    });

    // Message input events
    sendButton.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Character count
    messageInput.addEventListener('input', updateCharCount);
}

// Handle joining chat
function handleJoinChat() {
    const username = usernameInput.value.trim();
    
    if (!username) {
        alert('Please enter a username');
        return;
    }
    
    if (username.length > 20) {
        alert('Username must be 20 characters or less');
        return;
    }
    
    currentUsername = username;
    hideUsernameModal();
    connectToServer();
}

// Connect to Socket.IO server
function connectToServer() {
    socket = io();
    
    // Connection events
    socket.on('connect', () => {
        updateConnectionStatus(true);
        socket.emit('user_join', currentUsername);
        enableChat();
    });
    
    socket.on('disconnect', () => {
        updateConnectionStatus(false);
        disableChat();
    });
    
    // Chat events
    socket.on('chat_message', handleChatMessage);
    socket.on('user_joined', handleUserJoined);
    socket.on('user_left', handleUserLeft);
    socket.on('users_list', updateUsersList);
    socket.on('user_typing', handleUserTyping);
}

// Update connection status
function updateConnectionStatus(connected) {
    if (connected) {
        statusDot.classList.add('connected');
        statusText.textContent = 'Connected';
    } else {
        statusDot.classList.remove('connected');
        statusText.textContent = 'Disconnected';
    }
}

// Enable chat functionality
function enableChat() {
    messageInput.disabled = false;
    sendButton.disabled = false;
    messageInput.focus();
}

// Disable chat functionality
function disableChat() {
    messageInput.disabled = true;
    sendButton.disabled = true;
}

// Send message
function sendMessage() {
    const message = messageInput.value.trim();
    
    if (!message || !socket) return;
    
    socket.emit('chat_message', { message });
    messageInput.value = '';
    updateCharCount();
    
    // Clear typing indicator
    socket.emit('typing', false);
}

// Handle incoming chat messages
function handleChatMessage(messageData) {
    const messageElement = createMessageElement(messageData);
    messagesContainer.appendChild(messageElement);
    scrollToBottom();
}

// Handle user joined
function handleUserJoined(data) {
    const messageElement = createMessageElement(data);
    messagesContainer.appendChild(messageElement);
    scrollToBottom();
}

// Handle user left
function handleUserLeft(data) {
    const messageElement = createMessageElement(data);
    messagesContainer.appendChild(messageElement);
    scrollToBottom();
}

// Create message element
function createMessageElement(messageData) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${messageData.type}`;
    
    if (messageData.type === 'system') {
        messageDiv.innerHTML = `
            <div class="message-content">
                <div class="message-text">${messageData.message}</div>
                <div class="message-time">${messageData.timestamp}</div>
            </div>
        `;
    } else {
        const isOwnMessage = messageData.username === currentUsername;
        messageDiv.className += isOwnMessage ? ' sent' : ' received';
        
        messageDiv.innerHTML = `
            <div class="message-content">
                <div class="message-header">
                    <span class="message-username">${messageData.username}</span>
                    <span class="message-time">${messageData.timestamp}</span>
                </div>
                <div class="message-text">${escapeHtml(messageData.message)}</div>
            </div>
        `;
    }
    
    return messageDiv;
}

// Update users list
function updateUsersList(users) {
    userCount.textContent = users.length;
    
    if (users.length === 0) {
        usersList.innerHTML = '<div class="no-users">No users online</div>';
        return;
    }
    
    usersList.innerHTML = users.map(user => `
        <div class="user-item">
            <div class="user-avatar">${user.charAt(0).toUpperCase()}</div>
            <div class="user-name">${escapeHtml(user)}</div>
        </div>
    `).join('');
}

// Handle user typing
function handleUserTyping(data) {
    if (data.username === currentUsername) return;
    
    if (data.isTyping) {
        typingIndicator.querySelector('.typing-text').textContent = `${data.username} is typing...`;
        typingIndicator.style.display = 'flex';
    } else {
        typingIndicator.style.display = 'none';
    }
}

// Handle typing indicator
function handleTyping() {
    if (!socket) return;
    
    socket.emit('typing', true);
    
    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => {
        socket.emit('typing', false);
    }, 1000);
}

// Update character count
function updateCharCount() {
    const count = messageInput.value.length;
    charCount.textContent = `${count}/500`;
    
    if (count > 450) {
        charCount.style.color = '#ff6b6b';
    } else if (count > 400) {
        charCount.style.color = '#ffa726';
    } else {
        charCount.style.color = '#6c757d';
    }
}

// Scroll to bottom of messages
function scrollToBottom() {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add typing event listener to message input
messageInput.addEventListener('input', handleTyping);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Handle window resize for responsive design
window.addEventListener('resize', () => {
    scrollToBottom();
});

// Handle page visibility change
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden, stop typing indicator
        if (socket) {
            socket.emit('typing', false);
        }
    }
});

// Handle beforeunload to notify server
window.addEventListener('beforeunload', () => {
    if (socket) {
        socket.emit('typing', false);
    }
});
