import { Chatbot } from 'supersimpledev';
import { useRef, useEffect } from 'react';
import dayjs from 'dayjs';
import './ChatInput.css';

export function ChatInput({chatMsgs, setChatMsgs, inputText, setInputText, loading, setLoading}) {
    const inputRef = useRef(null);    

    function saveInputText(event){
        setInputText(event.target.value);
    }

    async function SendMsg(){
        if (!inputText) return;
        
        const currentTime = dayjs().format('HH:mm:ss');
        console.log(currentTime);
        const newChat = [
            ...chatMsgs,
            {
                message: inputText,
                sender: 'user',
                id: crypto.randomUUID(),
                time: currentTime
            }
        ];
        setChatMsgs(newChat);
        setInputText('');
        setLoading(true);
        
        const response = await Chatbot.getResponseAsync(inputText);
        
        const botTime = dayjs().format('HH:mm:ss');
        setChatMsgs([
            ...newChat,
            {
                message: response,
                sender: 'bot',
                id: crypto.randomUUID(),
                time: botTime
            }
        ]);
        setLoading(false);
        inputRef.current?.focus();
    }

    useEffect(() => {
        if (!loading && inputRef.current){
            inputRef.current.focus();
        }
    }, [loading]);

    return (
        <div className="Container">
            <input type="text" className="text"
            ref={inputRef}
            placeholder="Send a message to Chatbot" 
            size='30' 
            onChange={saveInputText}
            value={inputText} onKeyDown={(e) => {
                if (e.key === 'Enter'){
                    SendMsg();
                }
                else if (e.key === 'Escape'){
                    setInputText('');
                }
            }} disabled={loading}
            />
            <button className="send-button" onClick={SendMsg} disabled={!inputText}>Send</button>
        </div>
    );
}