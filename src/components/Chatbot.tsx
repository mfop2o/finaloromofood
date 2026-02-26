import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, input]);
    setInput('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="bg-white shadow-lg rounded-lg w-100 max-h-[500px] flex flex-col">
          <div className="flex justify-between items-center p-3 bg-amber-600 text-white rounded-t-lg">
            <h4 className="font-semibold">Ask Me Anything!</h4>
            <button onClick={() => setIsOpen(false)}>
              <X />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm text-gray-800">
            {messages.length === 0 ? (
              <p className="text-gray-400">Start the conversation...</p>
            ) : (
              messages.map((msg, idx) => (
                <div key={idx} className="bg-amber-100 p-2 rounded-md">{msg}</div>
              ))
            )}
          </div>

          <div className="p-3 border-t border-gray-200 flex">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md text-sm"
              placeholder="Type your message..."
            />
            <button
              onClick={sendMessage}
              className="bg-amber-600 text-white px-4 rounded-r-md hover:bg-amber-700 text-sm"
            >
              Send
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-amber-600 hover:bg-amber-700 text-white p-3 rounded-full shadow-lg flex items-center justify-center"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};

export default Chatbot;
