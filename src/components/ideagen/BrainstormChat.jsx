import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { brainstormChat } from '../../api/ideagenAPI';

export function BrainstormChat({ ideaState, onIdeaUpdate }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingMessage]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setIsLoading(true);
    setStreamingMessage('');

    const newUserMessage = {
      role: 'user',
      content: userMessage,
    };
    setMessages((prev) => [...prev, newUserMessage]);

    try {
      let fullResponse = '';
      await brainstormChat(userMessage, ideaState, (chunk) => {
        fullResponse += chunk;
        // During streaming, only show text before the JSON delimiter
        const delimIdx = fullResponse.indexOf('---JSON_UPDATE---');
        setStreamingMessage(delimIdx !== -1 ? fullResponse.slice(0, delimIdx).trim() : fullResponse);
      });

      // Parse response: split on delimiter
      let messageToDisplay = fullResponse;
      let updatedIdea = null;

      const delimiterIndex = fullResponse.indexOf('---JSON_UPDATE---');
      if (delimiterIndex !== -1) {
        // Text before delimiter = conversational message
        messageToDisplay = fullResponse.slice(0, delimiterIndex).trim();
        // Text after delimiter = JSON update
        const jsonPart = fullResponse.slice(delimiterIndex + '---JSON_UPDATE---'.length).trim();
        try {
          updatedIdea = JSON.parse(jsonPart);
        } catch (e) {
          // Try extracting JSON object from the remaining text
          const objStart = jsonPart.indexOf('{');
          const objEnd = jsonPart.lastIndexOf('}');
          if (objStart !== -1 && objEnd !== -1) {
            try {
              updatedIdea = JSON.parse(jsonPart.slice(objStart, objEnd + 1));
            } catch (e2) {
              console.warn('Failed to parse brainstorm JSON update', e2);
            }
          }
        }
      } else {
        // Fallback: try old JSON extraction method
        try {
          const start = fullResponse.indexOf('{');
          const end = fullResponse.lastIndexOf('}');
          if (start !== -1 && end !== -1) {
            const potentialJSON = fullResponse.slice(start, end + 1);
            const parsed = JSON.parse(potentialJSON);
            if (parsed.message) messageToDisplay = parsed.message;
            if (parsed.updatedIdeaState) updatedIdea = parsed.updatedIdeaState;
          }
        } catch (e) {
          // No JSON found, just use the full response as message
        }
      }

      // Clean up the message - remove any stray JSON artifacts
      if (!messageToDisplay || messageToDisplay.trim().length === 0) {
        messageToDisplay = 'Changes applied to your idea!';
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: messageToDisplay }]);
      if (updatedIdea) {
        onIdeaUpdate(updatedIdea);
      }

    } catch (error) {
      console.error('Brainstorm error:', error);
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error. Please check your API configuration.' }]);
    } finally {
      setIsLoading(false);
      setStreamingMessage('');
    }
  };

  return (
    <div className="flex flex-col h-full glass-card rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex-shrink-0 px-5 py-4 border-b border-white-5 bg-brand-10">
        <h2 className="font-semibold text-white flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center">
            <Bot className="w-4 h-4 text-black" />
          </div>
          Brainstorm Assistant
        </h2>
        <p className="text-10 text-gray-400 mt-1 uppercase tracking-wider font-bold">
          Refine your idea with AI
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && !streamingMessage && (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-2xl bg-brand-10 flex items-center justify-center mx-auto mb-4 border border-brand-20">
              <Sparkles className="w-8 h-8 text-brand-green" />
            </div>
            <p className="text-gray-400 text-sm font-medium">
              What should we change?
            </p>
            <p className="text-gray-500 text-xs mt-3 max-w-200 mx-auto leading-relaxed">
              "Add a payment system"<br />
              "Switch to Python backend"<br />
              "Make it more educational"
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
          >
            {message.role === 'assistant' && (
              <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-brand-20 border border-brand-20 flex items-center justify-center">
                <Bot className="w-4 h-4 text-brand-green" />
              </div>
            )}
            <div
              className={`max-w-[85%] px-4 py-3 rounded-2xl ${message.role === 'user'
                ? 'bg-brand-green text-black font-medium rounded-br-md shadow-brand-10'
                : 'bg-black-60 text-gray-100 rounded-bl-md border border-white-5 shadow-black-20 backdrop-blur-md'
                }`}
            >
              <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
            </div>
            {message.role === 'user' && (
              <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-white-5 border border-white-10 flex items-center justify-center">
                <User className="w-4 h-4 text-gray-400" />
              </div>
            )}
          </div>
        ))}

        {streamingMessage && (
          <div className="flex gap-3 justify-start">
            <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-brand-20 border border-brand-20 flex items-center justify-center">
              <Bot className="w-4 h-4 text-brand-green" />
            </div>
            <div className="max-w-[85%] px-4 py-3 rounded-2xl rounded-bl-md glass text-gray-100 border-white-5">
              <p className="text-sm whitespace-pre-wrap leading-relaxed">{streamingMessage}</p>
            </div>
          </div>
        )}

        {isLoading && !streamingMessage && (
          <div className="flex gap-3 justify-start">
            <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-brand-20 border border-brand-20 flex items-center justify-center">
              <Bot className="w-4 h-4 text-brand-green" />
            </div>
            <div className="px-4 py-3 rounded-2xl rounded-bl-md glass border-white-5">
              <div className="w-4 h-4 spinner" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="flex-shrink-0 p-4 bg-black-40 border-t border-white-5"
      >
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Suggest a modification..."
            disabled={isLoading}
            className="input-dark flex-1 text-sm bg-white-5 border-white-10"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="flex items-center justify-center w-12 h-12 bg-brand-green rounded-xl text-black hover-scale-105 active-scale-95 transition-all disabled:opacity-30 disabled:grayscale"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
}
