import { createContext, useContext, useState, type ReactNode } from 'react';

type Message = { text: string; mine: boolean };
type Conversation = {
  id: string;
  name: string;
  time: string;
  unread: number;
  messages: Message[];
  accepted?: boolean;
};

const incoming = (text: string) => ({ text, mine: false });
const outgoing = (text: string) => ({ text, mine: true });

const initial: Conversation[] = [
  { id: 'luna', name: 'LunaPlayz', time: '9:41 PM', unread: 0, accepted: true,
    messages: [incoming('Up for a few games?'), outgoing('Yeah! Ranked or casual?'),
      incoming('Casual to warm up!'), outgoing('Sounds good 🎮')] },
  { id: 'kai', name: 'KaiZero', time: '9:32 PM', unread: 2,
    messages: [outgoing('Still on for tonight?'), incoming('Just finished a match!'), incoming('Ready for ranked?')] },
  { id: 'nova', name: 'Nova', time: '8:54 PM', unread: 1,
    messages: [outgoing('Where should we build our base?'), incoming('Found a great spot by the lake!')] },
];

type Chats = {
  rooms: Conversation[];
  markRead: (id: string) => void;
  send: (id: string, text: string) => void;
  toggleInvite: (id: string) => void;
};
const ChatContext = createContext<Chats | null>(null);

export function useChats() {
  const chats = useContext(ChatContext);
  if (!chats) throw new Error('Missing ChatProvider');
  return chats;
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const [rooms, setRooms] = useState(initial);
  function markRead(id: string) {
    setRooms(list => list.map(r => r.id === id ? { ...r, unread: 0 } : r));
  }
  function toggleInvite(id: string) {
    setRooms(list => list.map(r => r.id === id ? { ...r, accepted: !r.accepted } : r));
  }
  function send(id: string, text: string) {
    const time = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    setRooms(list => {
      const room = list.find(r => r.id === id);
      if (!room) return list;
      return [{ ...room, time, messages: [...room.messages, outgoing(text)] }, ...list.filter(r => r.id !== id)];
    });
  }
  return <ChatContext.Provider value={{ rooms, markRead, send, toggleInvite }}>{children}</ChatContext.Provider>;
}
