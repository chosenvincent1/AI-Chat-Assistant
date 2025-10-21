import ChatMessage from "./ChatMessage"
// import DocumentUpload from "./DocumentUpload"
import ChatInput from "./ChatInput"
import { useState, useEffect, useRef } from "react"

export default function ChatContainer() {
    const [messages, setMessages] = useState([
        {sender: 'Chocho', text: 'Hello! I’m Chocho, your AI chat assistant — here to make things easier. What can I help you with?'}
    ])

    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({behavior: 'auto'});
    };

    useEffect(()=> {
        scrollToBottom();
    }, [messages]);

    const handleSend = (text: string) => {
        const userMsg = { sender: "user", text };
        setMessages(prev => [...prev, userMsg]);

        setTimeout(() => {
            const lliaResponse = {
                sender: "Chocho",
                text: "Got it! I'll process that and get back to you shortly.",
            };
            setMessages(prev => [...prev, lliaResponse]);
        }, 1000);
    };

    return (
        <div className="flex flex-col h-screen py-4 max-w-3xl mx-auto ">
            <div className="flex-1 overflow-y-auto no-scrollbar ">
                <div className="mb-6">
                    <ChatMessage sender={messages[0].sender} text={messages[0].text} />
                    {/* <DocumentUpload /> */}
                </div>
                {messages.slice(1).map((msg, index) => (
                    <ChatMessage key={index} sender={msg.sender} text={msg.text} />
                ))}

                <div ref={messagesEndRef} />
            </div>

            <ChatInput onSend={handleSend} />
        </div>
    )
}