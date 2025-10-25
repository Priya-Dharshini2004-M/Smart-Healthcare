import React, { useState, useEffect, useRef } from 'react';
import { FiMessageSquare, FiX, FiSend, FiMinus } from 'react-icons/fi'; // Or FiChevronsDown for minimize

const qaPairs = [
  {
    keywords: ["hello", "hi", "hey", "greetings"],
    answer: "Hello! How can I assist you with Healthora today?",
    options: ["Book appointment", "Our services", "Contact support"]
  },
  {
    keywords: ["appointment", "book", "schedule"],
    answer: "You can book an appointment through our app or website. Would you like a link to the appointments page?",
    options: ["Yes, link please", "Tell me about services"]
  },
  {
    keywords: ["services", "offer", "what do you do"],
    answer: "Healthora offers seamless appointment management, secure digital prescriptions, and personalized healthcare solutions.",
    options: ["Book appointment", "Privacy Policy"]
  },
  {
    keywords: ["contact", "support", "help", "phone", "email"],
    answer: "You can reach our support team at help@healthora.com or call us at (415) 555‑0132.",
    options: ["Book appointment", "Our services"]
  },
  {
    keywords: ["privacy", "policy", "data"],
    answer: "You can find our Privacy Policy on our website. It details how we handle your data.",
    options: ["Terms of Service", "Contact support"]
  },
  {
    keywords: ["terms", "service", "conditions"],
    answer: "Our Terms of Service are available on our website. Please review them for detailed information.",
    options: ["Privacy Policy", "Book appointment"]
  },
  {
    keywords: ["thank", "thanks"],
    answer: "You're welcome! Is there anything else I can help you with?",
    options: ["Book appointment", "Our services", "No thanks"]
  },
  {
    keywords: ["bye", "goodbye", "see you", "no thanks", "nothing else"],
    answer: "Goodbye! Have a healthy day!",
  },
  {
    keywords: ["how are you", "how it going"],
    answer: "I'm doing well, thank you for asking! Ready to help you with Healthora.",
    options: ["Book appointment", "Our services"]
  }
];

const defaultAnswer = "I'm sorry, I didn't quite understand that. Could you try rephrasing? You can ask about appointments, our services, or how to contact us.";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi there! I am Healthora Assistant. How can I help you today?', options: qaPairs[0].options }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen && messages.length === 0) { // Initial welcome message if chat was empty
        setMessages([{ sender: 'bot', text: 'Hi there! I am Healthora Assistant. How can I help you today?', options: qaPairs[0].options }]);
    }
  };

  const getBotResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase();
    for (const pair of qaPairs) {
      if (pair.keywords.some(keyword => lowerInput.includes(keyword))) {
        return { text: pair.answer, options: pair.options || null };
      }
    }
    return { text: defaultAnswer, options: ["Book appointment", "Our services", "Contact support"] };
  };

  const handleSend = (messageText = inputValue) => {
    if (messageText.trim() === '') return;

    const newUserMessage = { sender: 'user', text: messageText };
    setMessages(prevMessages => [...prevMessages, newUserMessage]);

    const botResponse = getBotResponse(messageText);
    setTimeout(() => {
      setMessages(prevMessages => [...prevMessages, { sender: 'bot', text: botResponse.text, options: botResponse.options }]);
    }, 500); // Simulate bot thinking

    setInputValue('');
  };

  const handleOptionClick = (optionText) => {
    handleSend(optionText);
  };


  if (!isOpen) {
    return (
      <button
        onClick={toggleChat}
        className="fixed bottom-5 right-5 bg-sky-500 hover:bg-sky-600 text-white p-4 rounded-full shadow-xl z-50 transition-transform duration-300 hover:scale-110"
        aria-label="Open chat"
      >
        <FiMessageSquare size={24} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-0 right-0 sm:bottom-5 sm:right-5 w-full sm:w-96 h-[70vh] sm:h-[60vh] sm:max-h-[500px] flex flex-col bg-white dark:bg-slate-800 rounded-t-lg sm:rounded-lg shadow-2xl z-50 border border-slate-300 dark:border-slate-700">
      {/* Header */}
      <div className="flex items-center justify-between p-3 bg-sky-500 text-white rounded-t-lg sm:rounded-t-lg">
        <h3 className="font-semibold text-lg">Healthora Assistant</h3>
        <div className="flex items-center space-x-2">
          <button onClick={toggleChat} className="hover:bg-sky-600 p-1 rounded" aria-label="Minimize chat">
            <FiMinus size={20} />
          </button>
          <button onClick={() => setIsOpen(false)} className="hover:bg-sky-600 p-1 rounded" aria-label="Close chat">
            <FiX size={20} />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 p-4 space-y-3 overflow-y-auto bg-slate-50 dark:bg-slate-700">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[75%] p-3 rounded-xl ${
                msg.sender === 'user'
                  ? 'bg-sky-500 text-white rounded-br-none'
                  : 'bg-slate-200 dark:bg-slate-600 text-slate-800 dark:text-slate-100 rounded-bl-none'
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              {msg.sender === 'bot' && msg.options && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {msg.options.map((option, i) => (
                    <button
                      key={i}
                      onClick={() => handleOptionClick(option)}
                      className="text-xs bg-sky-100 dark:bg-sky-700 text-sky-700 dark:text-sky-200 px-2 py-1 rounded-full hover:bg-sky-200 dark:hover:bg-sky-600"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 rounded-b-lg sm:rounded-b-lg">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center space-x-2"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 p-2 border border-slate-300 dark:border-slate-500 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none text-sm dark:bg-slate-700 dark:text-slate-100"
            aria-label="Chat message input"
          />
          <button
            type="submit"
            className="bg-sky-500 hover:bg-sky-600 text-white p-3 rounded-lg disabled:opacity-50"
            disabled={inputValue.trim() === ''}
            aria-label="Send message"
          >
            <FiSend size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chatbot;