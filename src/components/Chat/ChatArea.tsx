import React, { useState, useEffect, useRef } from 'react';
import { Gift, Image as ImageIcon, Smile, Settings } from 'lucide-react';
import MessageEmbed from './MessageEmbed';
import ArcadeGame from '../Game/ArcadeGame';
import SplitText from '../Animations/SplitText';
import TextType from '../Animations/TextType';
import { profileInfo } from '../../data/portfolioData';
import { GoogleGenerativeAI } from '@google/generative-ai';

interface ChatAreaProps {
  activeChannel: string;
}

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
}

const ChatArea: React.FC<ChatAreaProps> = ({ activeChannel }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const envApiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
  const [apiKey, setApiKey] = useState(envApiKey || localStorage.getItem('gemini_api_key') || '');
  const [tempApiKey, setTempApiKey] = useState(apiKey);
  const [showSettings, setShowSettings] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([]);
  }, [activeChannel]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue;
    const newMessage: Message = { id: Date.now().toString(), sender: 'user', text: userText };
    setMessages(prev => [...prev, newMessage]);
    setInputValue('');
    setIsTyping(true);

    if (!apiKey) {
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          sender: 'bot',
          text: "Hi! I am Siddham's AI assistant. To talk to me, please click the Settings gear icon in the chat bar and add your Google Gemini API key!"
        }]);
        setIsTyping(false);
      }, 1000);
      return;
    }

    try {
      const prompt = `You are the AI assistant for Siddham Shah's portfolio website. 
      Siddham is a B.Tech Computer Engineering student at NMIMS.
      Skills: Python, React, OpenCV, Deep Learning, Full-Stack Development.
      
      CRITICAL INSTRUCTION: You MUST ONLY answer questions related to Siddham Shah, his portfolio, his skills, his projects, or his professional background. 
      If the user asks ANYTHING else (e.g., coding help, general knowledge, jokes, unrelated topics), you must politely decline and steer the conversation back to Siddham's portfolio.
      
      User's message: "${userText}"
      
      Respond concisely and professionally in character.`;

      // 1. Fetch available models to ensure we don't get a 404
      const modelsRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
      const modelsData = await modelsRes.json();
      
      if (!modelsRes.ok) {
        throw new Error(modelsData.error?.message || 'Failed to list models. Is your API key correct?');
      }

      // 2. Find a model that supports generateContent
      const availableModels = modelsData.models
        ?.filter((m: any) => m.supportedGenerationMethods?.includes('generateContent'))
        ?.map((m: any) => m.name) || [];

      if (availableModels.length === 0) {
        throw new Error('No supported models found for your API key.');
      }

      // 3. Sort models by preference to create a fallback list
      const preferredModels = [
        availableModels.find((m: string) => m.includes('flash') && !m.includes('exp') && !m.includes('8b')),
        availableModels.find((m: string) => m.includes('flash')),
        availableModels.find((m: string) => m.includes('pro') && !m.includes('exp')),
        availableModels[0]
      ].filter(Boolean) as string[];
      
      const modelsToTry = [...new Set(preferredModels)];
      let responseText = '';
      let lastError: any = null;

      // 4. Try models in order until one succeeds
      for (const model of modelsToTry) {
        try {
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/${model}:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              contents: [{
                parts: [{
                  text: prompt
                }]
              }]
            })
          });

          const data = await response.json();
          
          if (!response.ok) {
            throw new Error(data.error?.message || 'Unknown API Error');
          }

          responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || "I didn't quite catch that.";
          lastError = null; // Success
          break; 
        } catch (error: any) {
          lastError = error;
          const errMsg = error.message?.toLowerCase() || '';
          // Only fallback if the error is due to high demand or quota limits
          if (!errMsg.includes('demand') && !errMsg.includes('quota') && !errMsg.includes('overloaded')) {
            break; 
          }
          console.warn(`Model ${model} failed with: ${error.message}. Trying next model...`);
        }
      }

      if (lastError) {
        throw lastError;
      }

      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: 'bot',
        text: responseText
      }]);
    } catch (error: any) {
      console.error(error);
      const errorMessage = error?.message || "Unknown error occurred.";
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: 'bot',
        text: `Oops! There was an error connecting to the Gemini API: ${errorMessage}`
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const saveApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('gemini_api_key', tempApiKey);
    setApiKey(tempApiKey);
    setShowSettings(false);
  };

  const channelNames: Record<string, string> = {
    'project-alpha': 'face-attendance',
    'project-beta': 'bioflow-insight',
    'project-deepfake': 'deepfake-detect',
    'project-ugv': 'ugv-surveillance'
  };
  
  const displayChannelName = channelNames[activeChannel] || activeChannel;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'transparent' }}>
      {/* Header */}
      <div style={{ height: 48, display: 'flex', alignItems: 'center', padding: '0 16px', borderBottom: '1px solid var(--bg-modifier-hover)', backgroundColor: 'rgba(49,51,56,0.3)', backdropFilter: 'blur(5px)' }}>
        <span style={{ color: 'var(--text-muted)', fontSize: 24, marginRight: 8 }}>#</span>
        <span style={{ color: 'var(--text-header)', fontWeight: 600, fontSize: 16 }}>
          {displayChannelName}
        </span>
        <div style={{ marginLeft: 'auto', cursor: 'pointer', display: envApiKey ? 'none' : 'block' }} onClick={() => setShowSettings(!showSettings)}>
          <Settings size={20} color={apiKey ? 'var(--brand-color)' : 'var(--text-muted)'} />
        </div>
      </div>

      {activeChannel === 'arcade' ? (
        <div style={{ flex: 1, width: '100%', overflow: 'hidden' }}>
          <ArcadeGame />
        </div>
      ) : (
        <>
          {/* Messages */}
          <div style={{ flex: 1, padding: '16px 16px 0 16px', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
            
            {/* Spacer to push everything to the bottom like Discord */}
            <div style={{ flex: 1 }} />

            <div style={{ marginTop: 'auto' }}>
              <MessageEmbed key={activeChannel} channel={activeChannel} />
            </div>

            {/* Dynamic Chat Messages */}
            {messages.map(msg => (
              <div key={msg.id} style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
                <img 
                  src={msg.sender === 'bot' ? profileInfo.avatar : 'https://api.dicebear.com/7.x/avataaars/svg?seed=GuestUser99'} 
                  alt="avatar" 
                  style={{ width: 40, height: 40, borderRadius: '50%' }} 
                />
                <div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 4 }}>
                    <span style={{ color: 'var(--text-header)', fontWeight: 600, fontSize: 16 }}>
                      {msg.sender === 'bot' ? profileInfo.name : 'Guest'}
                    </span>
                    {msg.sender === 'bot' && <span style={{ backgroundColor: 'var(--brand-color)', color: 'var(--text-pure)', fontSize: 10, padding: '2px 4px', borderRadius: 4, fontWeight: 'bold' }}>APP</span>}
                    <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>{msg.timestamp}</span>
                  </div>
                  <div style={{ color: 'var(--text-normal)', fontSize: 15, lineHeight: 1.5, wordBreak: 'break-word' }}>
                    <TextType text={msg.text} typingSpeed={15} showCursor={false} loop={false} />
                  </div>
                </div>
              </div>
            ))}
            {isTyping && <div style={{ color: 'var(--text-muted)', marginBottom: 16 }}>Siddham Bot is typing...</div>}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div style={{ padding: '0 16px 24px 16px' }}>
            {showSettings && (
              <form onSubmit={saveApiKey} style={{ marginBottom: 16, padding: 16, backgroundColor: 'var(--bg-secondary)', borderRadius: 8, border: '1px solid var(--brand-color)' }}>
                <div style={{ color: 'var(--text-header)', marginBottom: 8, fontWeight: 600 }}>Gemini API Setup</div>
                <div style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 12 }}>To enable AI responses, please provide a Gemini API key. This is stored locally in your browser.</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input 
                    type="password"
                    value={tempApiKey}
                    onChange={e => setTempApiKey(e.target.value)}
                    placeholder="Enter your Gemini API key"
                    style={{ flex: 1, padding: '8px 12px', borderRadius: 4, border: 'none', backgroundColor: 'var(--bg-message-input)', color: 'var(--text-normal)', outline: 'none' }}
                  />
                  <button type="submit" style={{ padding: '8px 16px', backgroundColor: 'var(--brand-color)', color: 'var(--text-pure)', border: 'none', borderRadius: 4, cursor: 'pointer', fontWeight: 600 }} className="interactive">Save</button>
                </div>
              </form>
            )}

            <form onSubmit={handleSend} style={{ 
              backgroundColor: 'var(--bg-secondary)', 
              borderRadius: 8, 
              padding: '10px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 12
            }}>
              <div 
                className="interactive"
                style={{ 
                  width: 24, 
                  height: 24, 
                  borderRadius: '50%', 
                  backgroundColor: 'var(--bg-tertiary)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  cursor: 'pointer' 
                }}
              >
                <span style={{ color: 'var(--text-muted)', fontSize: 18, lineHeight: 1 }}>+</span>
              </div>
              <input 
                type="text" 
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                placeholder={`Message #${displayChannelName}`}
                style={{ 
                  flex: 1, 
                  background: 'none', 
                  border: 'none', 
                  color: 'var(--text-normal)',
                  fontSize: 15,
                  outline: 'none'
                }} 
              />
              <div style={{ display: 'flex', gap: 12 }}>
                <Gift size={20} color="var(--text-muted)" className="interactive" style={{ cursor: 'pointer' }} />
                <ImageIcon size={20} color="var(--text-muted)" className="interactive" style={{ cursor: 'pointer' }} />
                <Smile size={20} color="var(--text-muted)" className="interactive" style={{ cursor: 'pointer' }} />
              </div>
            </form>
          </div>
        </>
      )}
    </div>
  );
};

export default ChatArea;
