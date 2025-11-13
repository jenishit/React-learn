import { useRef, useEffect } from 'react';

export function useAutoScroll(chatMsgs){
    const chatMsgsRef = useRef(null);
    useEffect(() => {
        const containerEl = chatMsgsRef.current;
        if (containerEl){
            containerEl.scrollTop = containerEl.scrollHeight;
        }
    }, [chatMsgs]);
    return chatMsgsRef;
}