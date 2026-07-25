// Fetch agent and user data (replace with actual API calls)
fetch('/api/agents')
.then(response => response.json())
.then(agents => {
    const agentList = document.querySelector('.agent-list');
    agents.forEach(agent => {
      const li = document.createElement('li');
      li.textContent = agent.name;
      agentList.appendChild(li);
    });
  });

fetch('/api/users')
.then(response => response.json())
.then(users => {
    const userList = document.querySelector('.user-list');
    users.forEach(user => {
      const li = document.createElement('li');
      li.textContent = user.name;
      userList.appendChild(li);
    });
  });

// Handle chat input
const chatInput = document.querySelector('.chat-input');
chatInput.addEventListener('keypress', function(event) {
  if (event.key === 'Enter') {
    const message = chatInput.value;
    // Send message to backend for processing
    // Display message in chat history
    chatInput.value = '';
  }
});