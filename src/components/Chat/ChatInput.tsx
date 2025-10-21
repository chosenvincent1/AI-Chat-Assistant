import { useState } from "react";

interface ChatInputProps {
  onSend: (text: string) => void;
}

export default function ChatInput({onSend}: ChatInputProps) {
    const [input, setInput] = useState("");

    const handleSend = () => {
        if (!input.trim()) return;
        onSend(input);
        setInput("");
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") handleSend();
    };

    return (
        <div className="flex items-center h-28 relative ">
            <input
                type="text"
                placeholder="Respond to Chocho"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 border h-full w-full rounded-lg px-3 py outline-none shadow-lg"
            />
            <button
                onClick={handleSend}
                className="bg-black text-white py-2 px-3 rounded-md absolute right-1.5 bottom-1.5 hover:bg-black">
                ➤
            </button>
        </div>
    )
}