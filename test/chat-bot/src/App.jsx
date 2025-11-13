import { useState, useEffect } from 'react';
import './App.css';
import { ChatInput } from './components/ChatInput';
import { Chat } from './components/Chat';
import { Chatbot } from 'supersimpledev';

function App() {
  useEffect(() => {
    Chatbot.addResponses({
      'Hi': 'Hello There! How are you doing?'
    })
  })
  const [chatMsgs, setChatMsgs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [inputText, setInputText] =  useState('');
  return (
    <div className="App-container">
      <Chat 
        chatMsgs={chatMsgs}
        loading={loading}
      />
      <ChatInput 
        chatMsgs={chatMsgs}
        setChatMsgs={setChatMsgs}
        inputText={inputText}
        setInputText={setInputText}
        loading={loading}
        setLoading={setLoading}
      />
    </div>
  );
}

export default App
