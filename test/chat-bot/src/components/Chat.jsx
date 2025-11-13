import { useAutoScroll } from "./useAutoScroll";
import ChatMsg from "./ChatMsg";
import Loading from '../assets/loading-spinner.gif';

export function Chat ({chatMsgs, loading}){     
    const chatMsgsRef = useAutoScroll(chatMsgs);       
    return (
        <div className='chat-container' ref={chatMsgsRef}>
            {chatMsgs.map((chatMsg) => {
                return (
                    <ChatMsg
                        message = {chatMsg.message}
                        sender = {chatMsg.sender}
                        key = {chatMsg.id}
                        time = {chatMsg.time}
                    />
                );
            })}
            {loading && <img className="Loader" src={Loading}/>}
            {!chatMsgs.length && <p>Welcome to the chatbot project! Send a message using the textbox below.</p>}
        </div>
    );
}