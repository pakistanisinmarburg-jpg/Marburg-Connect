import { useState, useEffect, useRef } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Send, ArrowLeft, MessageCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import EmptyState from '../components/shared/EmptyState';
import { format } from 'date-fns';

const mockConversations = [
  { id: '1', name: 'Sarah M.', lastMessage: 'Hey! Is the room still available?', time: '2m ago', avatar: 'S', unread: 2 },
  { id: '2', name: 'Ahmed K.', lastMessage: 'See you at the Sprach Café!', time: '1h ago', avatar: 'A', unread: 0 },
  { id: '3', name: 'Lisa W.', lastMessage: 'Thanks for the info about the visa office', time: '3h ago', avatar: 'L', unread: 0 },
  { id: '4', name: 'Raj P.', lastMessage: 'I can help you with German practice', time: '1d ago', avatar: 'R', unread: 1 },
];

const mockMessages = [
  { id: '1', sender: 'other', content: 'Hey! I saw your housing post. Is the room still available?', time: '10:30' },
  { id: '2', sender: 'me', content: 'Hi! Yes, it\'s still available. Would you like to visit?', time: '10:32' },
  { id: '3', sender: 'other', content: 'That would be great! When can I come?', time: '10:33' },
  { id: '4', sender: 'me', content: 'How about tomorrow at 3pm?', time: '10:35' },
  { id: '5', sender: 'other', content: 'Perfect! Can you send me the address?', time: '10:36' },
];

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState(mockMessages);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!newMessage.trim()) return;
    setMessages([...messages, { id: Date.now().toString(), sender: 'me', content: newMessage, time: format(new Date(), 'HH:mm') }]);
    setNewMessage('');
  };

  if (selectedChat) {
    return (
      <div className="flex flex-col h-[calc(100vh-5rem)]">
        <div className="sticky top-0 z-40 bg-card/90 backdrop-blur-xl border-b border-border px-4 py-3 flex items-center gap-3">
          <button onClick={() => setSelectedChat(null)} className="p-1.5 rounded-full hover:bg-muted">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
            {selectedChat.avatar}
          </div>
          <h1 className="text-base font-bold">{selectedChat.name}</h1>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                msg.sender === 'me'
                  ? 'bg-primary text-primary-foreground rounded-br-md'
                  : 'bg-muted rounded-bl-md'
              }`}>
                <p className="text-sm">{msg.content}</p>
                <span className={`text-[10px] mt-1 block ${msg.sender === 'me' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{msg.time}</span>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        <div className="border-t border-border p-3 bg-card flex gap-2">
          <Input
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 rounded-xl"
          />
          <Button size="icon" onClick={handleSend} disabled={!newMessage.trim()} className="rounded-xl">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="sticky top-0 z-40 bg-card/90 backdrop-blur-xl border-b border-border px-4 py-3">
        <h1 className="text-lg font-bold">Messages</h1>
      </div>
      {mockConversations.length === 0 ? (
        <EmptyState icon={MessageCircle} title="No messages yet" subtitle="Start a conversation!" />
      ) : (
        <div className="divide-y divide-border">
          {mockConversations.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setSelectedChat(chat)}
              className="w-full flex items-center gap-3 p-4 hover:bg-muted/50 transition-colors text-left"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-lg font-bold text-primary flex-shrink-0">
                {chat.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold">{chat.name}</h3>
                  <span className="text-[10px] text-muted-foreground">{chat.time}</span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{chat.lastMessage}</p>
              </div>
              {chat.unread > 0 && (
                <div className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                  {chat.unread}
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}