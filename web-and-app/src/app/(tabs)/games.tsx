import { useState } from 'react';
import { ScrollView, TextInput, View } from 'react-native';
import { Initial, box, Label, muted, row } from '@/components/ui';
import { players } from '@/components/players';

export default function Games() {
  const [query, setQuery] = useState('');
  const games = players.filter(p => p.game.toLowerCase().includes(query.trim().toLowerCase()));
  return <ScrollView contentContainerStyle={{ alignSelf: 'center', width: '100%', maxWidth: 630, gap: 14, padding: 20 }}>
    <Label size={30} bold>Games</Label>
    <TextInput value={query} onChangeText={setQuery} placeholder="Search games" placeholderTextColor={muted}
      style={[box, { fontSize: 16, color: 'white', fontFamily: 'Outfit' }]} />
    {games.map(p => <View key={p.id} style={[box, row]}>
      <Initial name={p.name} size={52} />
      <View><Label bold size={18}>{p.game}</Label><Label color={muted}>{p.name} · {p.rank}</Label></View>
    </View>)}
    {!games.length && <Label>No games found</Label>}
  </ScrollView>;
}
