import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { XIcon, MessageCircleIcon } from './Icons';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export const Chatbot: React.FC = () => {
  const { state, dispatch } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! 👋 I'm FoodBot, your AI assistant. How can I help you today?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');

  const quickReplies = [
    'Track my order',
    'View menu',
    'Contact support',
    'Apply coupon'
  ];

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('track') || lowerMessage.includes('order status')) {
      if (state.orders.length > 0) {
        const latestOrder = state.orders[0];
        return `Your latest order ${latestOrder.id} is currently "${latestOrder.status.replace('-', ' ')}". Estimated delivery: ${latestOrder.estimatedDelivery}. Would you like to view the full tracking?`;
      }
      return "You don't have any active orders. Would you like to browse restaurants?";
    }
    
    if (lowerMessage.includes('menu') || lowerMessage.includes('food')) {
      return "We have a variety of cuisines! 🍕🍔🍜 You can browse restaurants from the home page. Popular choices include Spice Garden for Indian food and Pizza Paradise for Italian!";
    }
    
    if (lowerMessage.includes('coupon') || lowerMessage.includes('discount')) {
      return "Here are some active coupons:\n• WELCOME20 - 20% off first order\n• FLAT50 - Rs 250 off on orders above Rs 1250\n• AKBAR10 - 10% off (special code!)";
    }
    
    if (lowerMessage.includes('contact') || lowerMessage.includes('support') || lowerMessage.includes('help')) {
      return "You can reach us at:\n📧 support@foodexpress.com\n📞 1-800-FOOD-EXP\n\nOr you can continue chatting with me for quick help!";
    }
    
    if (lowerMessage.includes('delivery') || lowerMessage.includes('time')) {
      return "Delivery times vary by restaurant. Most orders arrive within 25-45 minutes. You can see estimated delivery time on each restaurant's page.";
    }
    
    if (lowerMessage.includes('payment') || lowerMessage.includes('pay')) {
      return "We accept multiple payment methods:\n💳 Credit/Debit Cards\n🅿️ PayPal\n💵 Cash on Delivery\n\nAll payments are secure and encrypted!";
    }
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return "Hello there! 😊 Great to see you! How can I make your food ordering experience better today?";
    }
    
    if (lowerMessage.includes('thank')) {
      return "You're welcome! 🙏 Is there anything else I can help you with?";
    }
    
    return "I'm here to help! You can ask me about:\n• Order tracking\n• Menu recommendations\n• Coupons & discounts\n• Payment methods\n• Delivery times\n\nWhat would you like to know?";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simulate bot typing
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(input),
        isBot: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 800);
  };

  const handleQuickReply = (reply: string) => {
    setInput(reply);
    handleSend();
  };

  if (!state.showChatbot) {
    return (
      <button
        onClick={() => dispatch({ type: 'TOGGLE_CHATBOT' })}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-orange-500 to-red-500 rounded-full shadow-lg flex items-center justify-center text-white hover:shadow-xl transition-all z-50 group"
      >
        <MessageCircleIcon size={24} />
        <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center animate-pulse">
          1
        </span>
      </button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 w-96 max-w-[calc(100vw-48px)] rounded-2xl shadow-2xl z-50 overflow-hidden ${
      state.darkMode ? 'bg-gray-800' : 'bg-white'
    }`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 p-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-xl">🤖</span>
            </div>
            <div>
              <h3 className="font-bold">FoodBot AI</h3>
              <p className="text-xs text-white/80">Always here to help</p>
            </div>
          </div>
          <button
            onClick={() => dispatch({ type: 'TOGGLE_CHATBOT' })}
            className="p-1 hover:bg-white/20 rounded-full transition-colors"
          >
            <XIcon size={20} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="h-80 overflow-y-auto p-4 space-y-4">
        {messages.map(message => (
          <div
            key={message.id}
            className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-2xl ${
                message.isBot
                  ? state.darkMode
                    ? 'bg-gray-700 text-white'
                    : 'bg-gray-100 text-gray-900'
                  : 'bg-orange-500 text-white'
              }`}
            >
              <p className="text-sm whitespace-pre-line">{message.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Replies */}
      <div className="px-4 pb-2 flex flex-wrap gap-2">
        {quickReplies.map(reply => (
          <button
            key={reply}
            onClick={() => handleQuickReply(reply)}
            className={`text-xs px-3 py-1.5 rounded-full ${
              state.darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            } transition-colors`}
          >
            {reply}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className={`p-4 border-t ${state.darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className={`flex-1 px-4 py-2.5 rounded-full ${
              state.darkMode
                ? 'bg-gray-700 text-white placeholder-gray-400'
                : 'bg-gray-100 text-gray-900 placeholder-gray-500'
            } focus:outline-none focus:ring-2 focus:ring-orange-500`}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="px-4 py-2.5 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-full transition-colors"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};
