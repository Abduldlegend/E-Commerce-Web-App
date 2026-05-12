import { useEffect, useRef } from "react";
import ChatMessage from './ChatMessage'
import '../src/index.css'

function useAutoScroll(dependencies) {
    const containerRef = useRef(null);

                useEffect(() => {
                    const containerElem = containerRef.current;
                    if (containerElem) {
                        containerElem.scrollTop = containerElem.scrollHeight;
                    }
                }, [dependencies]);

                return containerRef
}

export default function ChatMessages({ message }) {

                const chatMessagesRef =useAutoScroll([ChatMessages])
                
                return (
                    <div 
                        className="message-list"  
                        ref= {chatMessagesRef}
                    >
                        
                        {message.map((chat) =>
                            <ChatMessage
                                key={chat.id}
                                message={chat.message}
                                sender={chat.sender}
                                time={chat.time}
                            />
                        )}
                    </div>

                )
            }