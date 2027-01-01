import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Search, X } from 'lucide-react-native';
import { useChats } from '@/components/conversations';
import { edge, IconButton, Initial, Label, muted, panel, purple, row } from '@/components/ui';

export default function ChatList() {
  const { rooms, markRead } = useChats();
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [unreadOnly, setUnreadOnly] = useState(false);
  const unread = rooms.filter(r => r.unread > 0).length;
  const visible = rooms.filter(r => (!unreadOnly || r.unread) &&
    r.name.toLowerCase().includes(query.trim().toLowerCase()));

  return <ScrollView keyboardShouldPersistTaps="handled"
    contentContainerStyle={{ width: '100%', maxWidth: 630, alignSelf: 'center', padding: 18 }}>
    <View style={[row, { justifyContent: 'space-between', marginBottom: 14 }]}>
      <Label size={30} bold>Chats</Label>
      <IconButton icon={searching ? X : Search} label={searching ? 'Close search' : 'Search chats'}
        onPress={() => { setSearching(!searching); setQuery(''); }} />
    </View>
    {searching && <TextInput autoFocus value={query} onChangeText={setQuery} placeholder="Search by name"
      placeholderTextColor={muted} style={{ backgroundColor: panel, color: 'white', fontFamily: 'Outfit',
        fontSize: 16, padding: 13, borderRadius: 14, marginBottom: 14 }} />}
    <View style={[row, { marginBottom: 14 }]}>
      {[false, true].map(filter => {
        const selected = filter === unreadOnly;
        return <Pressable key={String(filter)} accessibilityRole="button" accessibilityState={{ selected }}
          onPress={() => setUnreadOnly(filter)} style={[row, { backgroundColor: selected ? '#773aed' : panel,
            paddingVertical: 9, paddingHorizontal: 18, borderRadius: 22 }]}>
          <Label bold size={15}>{filter ? 'Unread' : 'All'}</Label>
          {filter && unread > 0 && <Label size={14} color={selected ? 'white' : purple} bold>{unread}</Label>}
        </Pressable>;
      })}
    </View>
    {visible.map(room => (
      <Pressable key={room.id} accessibilityRole="button" onPress={() => {
        markRead(room.id);
        router.push({ pathname: '/chat/[id]', params: { id: room.id } });
      }} style={({ pressed }) => [row, { gap: 13, paddingVertical: 17, borderBottomWidth: 1,
        borderColor: edge, backgroundColor: pressed ? panel : 'transparent' }]}>
        <Initial name={room.name} size={54} />
        <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
          <Label bold size={18}>{room.name}</Label>
          <Text numberOfLines={1} style={{ color: muted, fontFamily: 'Outfit', fontSize: 15 }}>
            {room.messages[room.messages.length - 1].text}
          </Text>
        </View>
        <View style={{ alignItems: 'flex-end', height: 46, justifyContent: 'space-between' }}>
          <Label size={12} color={muted}>{room.time}</Label>
          {room.unread > 0 && <View style={{ minWidth: 22, height: 22, borderRadius: 11,
            backgroundColor: '#8846ff', alignItems: 'center', justifyContent: 'center' }}>
            <Label bold size={13}>{room.unread}</Label>
          </View>}
        </View>
      </Pressable>
    ))}
    {!visible.length && <Label color={muted}>{query ? 'No chats found.' : 'You’re all caught up.'}</Label>}
  </ScrollView>;
}
