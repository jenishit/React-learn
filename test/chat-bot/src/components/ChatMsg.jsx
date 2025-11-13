import Robot from '../assets/bot.png';
import User from '../assets/user.png';

function ChatMsg (props){
    const {message, sender, time} = props;
    return (
        <div className={
            sender === 'user' ? 'chat-user' : 'chat-bot'
        }>
            {sender === 'bot' && (<img src={Robot} className="profile"/>)}
            <div className="Message">
                <div>{message}</div>
                <div className='timestamp'>{time}</div>
            </div>
            {sender === 'user' && (<img src={User} className="profile"/>)}
        </div>
    );
}

export default ChatMsg;