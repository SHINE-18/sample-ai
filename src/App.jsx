import React, { useState, useEffect, useRef } from 'react';
import ChatBubble from './components/ChatBubble';
import ProfileModal from './components/ProfileModal';
import LoadingIndicator from './components/LoadingIndicator';
import useGeminiAPI from './hooks/useGeminiAPI';
import './index.css';

function App() {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      message: 'Welcome! How can I help you make a smart food decision today? You can ask me things like:<br><ul class="list-disc list-inside mt-2 space-y-1"><li>"Is pizza healthy for someone with diabetes?"</li><li>"What are good breakfast options for weight loss?"</li><li>"Should I eat bananas if I have high blood pressure?"</li></ul>',
      avatar: '🍎'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userProfile, setUserProfile] = useState({
    age: '',
    weight: '',
    height: '',
    activityLevel: 'Sedentary (little or no exercise)',
    restrictions: 'None',
    goals: 'Maintain general health'
  });
  const [welcomeMessage, setWelcomeMessage] = useState('');
  const chatContainerRef = useRef(null);
  const { getBotResponse, isLoading } = useGeminiAPI();

  useEffect(() => {
    loadProfile();
  }, []);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const loadProfile = () => {
    const savedProfile = localStorage.getItem('nutribotUserProfile');
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setUserProfile(profile);
      setWelcomeMessage('<p><span class="font-bold">Welcome back!</span> Your profile is set. <a href="#" id="open-profile-btn-alt" class="underline">Update it anytime</a>.</p>');
    } else {
      setWelcomeMessage('<p><span class="font-bold">Tip:</span> <a href="#" id="open-profile-btn" class="underline">Set up your health profile</a> to get more personalized recommendations!</p>');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    setMessages(prev => [...prev, { sender: 'user', message: userMessage }]);
    setInputValue('');

    try {
      const botResponse = await getBotResponse(userMessage, userProfile);
      const htmlResponse = window.marked.parse(botResponse);
      setMessages(prev => [...prev, { sender: 'bot', message: htmlResponse, avatar: '🍎' }]);
    } catch {
      setMessages(prev => [...prev, { sender: 'bot', message: 'Sorry, I encountered an error. Please try again.', avatar: '🍎' }]);
    }
  };

  const handleProfileSave = (newProfile) => {
    setUserProfile(newProfile);
    setWelcomeMessage('<p class="text-green-800"><span class="font-bold">Profile Saved!</span> Ready for your personalized advice.</p>');
    setTimeout(() => {
      loadProfile();
    }, 100);
  };

  return (
    <div className="flex flex-col h-screen antialiased text-slate-800">
      {/* Main Container */}
      <div className="flex-1 p-4 md:p-6 lg:p-8 flex flex-col max-w-4xl mx-auto w-full">
        {/* Header */}
        <header className="mb-6 text-center">
          <h1 className="text-4xl font-bold text-slate-900 flex items-center justify-center">
            <span className="text-3xl mr-3">🍎</span> NutriBot AI
          </h1>
          <p className="text-slate-600 mt-2">Your AI-Powered Chatbot for Smart Food Decisions</p>
        </header>

        {/* Profile & Welcome Message */}
        <div className="bg-amber-100 border-l-4 border-amber-500 text-amber-800 p-4 rounded-r-lg mb-4" dangerouslySetInnerHTML={{ __html: welcomeMessage }} onClick={(e) => {
          if (e.target.tagName === 'A') {
            e.preventDefault();
            setIsModalOpen(true);
          }
        }} />

        {/* Chat Interface */}
        <div className="flex-1 bg-white border border-slate-300 rounded-xl shadow-lg flex flex-col">
          {/* Chat Messages */}
          <div ref={chatContainerRef} className="flex-1 p-6 space-y-4 overflow-y-auto chat-container">
            {messages.map((msg, index) => (
              <ChatBubble key={index} sender={msg.sender} message={msg.message} avatar={msg.avatar} />
            ))}
            {isLoading && <LoadingIndicator />}
          </div>

          {/* Chat Input */}
          <div className="border-t border-slate-200 p-4">
            <form onSubmit={handleSubmit} className="flex items-center gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about any food..."
                className="flex-1 w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
                autoComplete="off"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-transform active:scale-95 disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14"/>
                  <path d="m12 5 7 7-7 7"/>
                </svg>
                <span className="ml-2 hidden sm:inline">Send</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Profile Modal */}
      <ProfileModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        userProfile={userProfile}
        setUserProfile={handleProfileSave}
      />
    </div>
  );
}

export default App;
