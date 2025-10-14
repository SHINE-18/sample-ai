import React from 'react';

const ChatBubble = ({ sender, message, avatar }) => {
  const isUser = sender === 'user';

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'justify-end' : ''}`}>
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
          {avatar}
        </div>
      )}
      <div className={`p-4 rounded-xl max-w-lg ${isUser ? 'chat-bubble-user' : 'chat-bubble-bot'}`}>
        {!isUser && <p className="font-semibold mb-1">NutriBot AI</p>}
        <div className={`bot-response prose prose-sm max-w-none ${isUser ? '' : 'prose-invert'}`} dangerouslySetInnerHTML={{ __html: message }} />
      </div>
      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
          U
        </div>
      )}
    </div>
  );
};

export default ChatBubble;
