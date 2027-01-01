import { useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, View } from 'react-native';
import { useChats } from '@/components/conversations';
import { router, Redirect, useLocalSearchParams } from 'expo-router';
import { Check, ChevronLeft, Gamepad2, Plus, Send } from 'lucide-react-native';
import { Initial, box, edge, IconButton, Label, muted, panel, purple, row } from '@/components/ui';

export default function Chat() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { rooms, send: post, toggleInvite } = useChats();
  const room = rooms.find(r => r.id === id);
  const [draft, setDraft] = useState('');

  const [suggest, toggle] = useState(false);
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  if (!room) return <Redirect href="/chat" />;
  const { messages, accepted, name } = room;
  function send() {
    if (!draft.trim()) return;
    post(id, draft.trim());
    setDraft('');
    toggle(false);
  }
  return <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    style={{ flex: 1, width: '100%', maxWidth: 630, alignSelf: 'center', paddingHorizontal: 16 }}>
    <View style={[row, { paddingVertical: 12 }]}>
      <IconButton icon={ChevronLeft} label="Back to chats" onPress={() => router.dismissTo('/chat')} />
      <Initial name={name} size={48} />
      <View><Label bold size={21}>{name}</Label><Label color={purple}>Online</Label></View>
    </View>
    <ScrollView ref={scroll} contentContainerStyle={{ gap: 14, paddingBottom: 16 }}
      onContentSizeChange={() => scroll.current?.scrollToEnd()}>
      {accepted !== undefined && <View style={[box, { padding: 0, overflow: 'hidden', gap: 0 }]}>
        <View style={[row, { padding: 12 }]}>
          <Gamepad2 size={27} color="white" />
          <View style={{ flex: 1 }}><Label bold size={19}>Valorant</Label><Label size={14} color={muted}>Tonight · 8:00 PM</Label></View>
          <Pressable onPress={() => toggleInvite(id)} style={[row, { borderRadius: 12, padding: 8, borderWidth: 1, borderColor: purple }]}>
            {accepted && <Check color={purple} size={16} />}<Label size={14} color={purple}>{accepted ? 'Accepted' : 'Accept'}</Label>
          </Pressable>
        </View>
      </View>}
      <View style={[row, { justifyContent: 'center' }]}><Label color={muted} size={14}>Today</Label></View>
      {messages.map(({ text, mine }, i) => {
        return <View key={i} style={[row, { justifyContent: mine ? 'flex-end' : 'flex-start' }]}>
          {!mine && <Initial name={name} size={36} />}
          <View style={{ maxWidth: '80%', paddingVertical: 11, paddingHorizontal: 15, backgroundColor: mine ? '#7938ec' : '#302744', borderRadius: 18 }}>
            <Label>{text}</Label>
          </View>
        </View>;
      })}
    </ScrollView>
    {suggest && <Pressable onPress={() => { setDraft('Ready for a game?'); toggle(false); }} style={box}>
      <Label>Ready for a game?</Label>
    </Pressable>}
    <View style={[row, { paddingVertical: 12, borderTopWidth: 1, borderColor: edge }]}>
      <IconButton icon={Plus} label="Quick reply" onPress={() => toggle(!suggest)} />
      <TextInput value={draft} onChangeText={setDraft} placeholder="Message..." placeholderTextColor={muted}
        onSubmitEditing={send} returnKeyType="send" style={{ flex: 1, minWidth: 0, backgroundColor: panel,
          paddingHorizontal: 16, height: 46, color: 'white', fontFamily: 'Outfit', fontSize: 16, borderRadius: 23 }} />
      <IconButton icon={Send} label="Send" filled onPress={send} />
    </View>
  </KeyboardAvoidingView>;
}
