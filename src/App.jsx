
import { useState } from 'react';

import ChatInput from './components/ChatInput';
import ChatMessages from './components/ChatMessages';

import './App.css';

function App() {
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      message: 'Hello! How can I help you?',
      sender: 'robot'
    }
  ]);

  function sendMessage(text) {
    const userMessage = {
      id: Date.now(),
      message: text,
      sender: 'user'
    };

    const robotMessage = {
      id: Date.now() + 1,
      message: 'Thanks for your message!',
      sender: 'robot'
    };

    setChatMessages((previousMessages) => [
      ...previousMessages,
      userMessage,
      robotMessage
    ]);
  }

  return (
    <div className="app-container">
      <h1>My React Chatbot</h1>

      <ChatMessages chatMessages={chatMessages} />

      <ChatInput onSend={sendMessage} />
    </div>
  );
}

export default App;
