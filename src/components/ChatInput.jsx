
import { useState } from 'react';
import './ChatInput.css';

function ChatInput({ onSend }) {
  const [inputText, setInputText] = useState('');

  function sendMessage() {
    if (inputText.trim() === '') {
      return;
    }

    onSend(inputText);
    setInputText('');
  }

  return (
    <div className="input-container">
      <input
        type="text"
        placeholder="Send a message..."
        value={inputText}
        onChange={(event) =>
          setInputText(event.target.value)
        }
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            sendMessage();
          }
        }}
      />

      <button onClick={sendMessage}>
        Send
      </button>
    </div>
  );
}

export default ChatInput;
