
interface ChatMessageProps {
  sender: string;
  text: string;
}

export default function ChatMessage({sender, text}: ChatMessageProps) {
    const isUser = sender === "user";
    return (
        <div className={`flex flex-col ${isUser ? "items-end" : "items-start"} mb-3`}>
            { !isUser && <p className="text-gray-800 mb-2">Chocho</p>}
            <div
                className={`max-w-[70%] p-3 rounded-xl text-sm ${
                isUser ? "bg-black text-white" : "bg-gray-200 text-gray-800"
                }`}
            >
                {text}
            </div>
        </div>
    )
}