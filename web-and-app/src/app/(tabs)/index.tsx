import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Bell, Gamepad2, Heart, Layers, Mic, MicOff, SlidersHorizontal, X } from 'lucide-react-native';
import { Action, Initial, bg, box, edge, IconButton, Label, Logo, muted, panel, purple, row, violet, wideScreen } from '@/components/ui';
import { defaults, Filters, type Preferences } from '@/components/filters';
import { matches, players } from '@/components/players';

export default function Home() {
  const { width, height } = useWindowDimensions();
  const wide = width >= wideScreen;
  const [prefs, setPrefs] = useState(defaults);
  const [show, setShow] = useState(false);
  const [likes, setLikes] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const [notice, setNotice] = useState(false);
  const pool = players.filter(p => matches(p, prefs) && !likes.includes(p.id));
  const player = pool[index % pool.length];
  const cardHeight = wide ? 608 : Math.max(380, Math.min(height - 275, width * 1.55, 650));

  function apply(next: Preferences) {
    setPrefs(next);
    setIndex(0);
    setShow(false);
  }

  return <ScrollView contentContainerStyle={{ padding: wide ? 28 : 14 }}>
    <View style={{ flexDirection: 'row', gap: 44, width: '100%', maxWidth: wide ? 990 : 480, alignSelf: 'center' }}>
      <View style={{ flex: 1 }}>
        <View style={[row, { justifyContent: 'space-between', marginBottom: 12 }]}>
          {wide ? <Label size={32} bold>Find your duo</Label> : <Logo />}
          <View style={row}>
            <IconButton icon={Bell} label="Likes" onPress={() => setNotice(!notice)} />
            {!wide && <IconButton icon={SlidersHorizontal} label="Match filters" onPress={() => setShow(true)} />}
          </View>
        </View>
        {notice && <View style={[box, { marginBottom: 12 }]}>
          <Label bold>Players you liked</Label>
          <Label color={muted}>{likes.map(i => players[i].name).join(', ') || 'No likes yet.'}</Label>
          {likes.length > 0 && <Pressable onPress={() => setLikes([])}><Label color={purple}>Clear likes</Label></Pressable>}
        </View>}
        {!wide && <View style={{ marginBottom: 14 }}><Label size={29} bold>Find your duo</Label></View>}
        {player ? <>
          <View style={{ height: cardHeight, borderRadius: 26, overflow: 'hidden', backgroundColor: panel }}>
            <LinearGradient colors={['#43296c', '#211636', '#100a20']} style={[StyleSheet.absoluteFill,
              { alignItems: 'center', justifyContent: 'center', paddingBottom: 155 }]}>
              <Initial name={player.name} size={Math.min(132, cardHeight * .29)} />
            </LinearGradient>
            <View style={{ position: 'absolute', bottom: 57, left: 20, right: 14, gap: 7 }}>
              <Label bold size={31}>{player.name}, {player.age}</Label>
              <View style={row}>
                <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: purple }} />
                <Label color="#d2b6ff">Online now</Label>
              </View>
              <Label size={18}>{player.bio}</Label>
              <View style={[row, { marginTop: 6, flexWrap: 'wrap', gap: 7 }]}>
                {[Gamepad2, Layers, player.mic === 'Mic on' ? Mic : MicOff].map((Icon, i) =>
                  <View key={i} style={[row, { gap: 5, backgroundColor: '#302047ed', borderWidth: 1,
                    borderColor: '#77549d', paddingVertical: 6, paddingHorizontal: 9, borderRadius: 11 }]}>
                    <Icon size={16} color={purple} />
                    <Label size={14}>{[player.game, player.rank, player.mic][i]}</Label>
                  </View>)}
              </View>
            </View>
          </View>
          <View style={[row, { marginTop: -36, justifyContent: 'center', gap: 24 }]}>
            <Pressable accessibilityRole="button" accessibilityLabel="Pass" disabled={pool.length < 2}
              style={[styles.circle, { backgroundColor: panel, opacity: pool.length < 2 ? .5 : 1 }]}
              onPress={() => setIndex((index + 1) % pool.length)}>
              <X color="white" size={36} strokeWidth={3.5} />
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Like" onPress={() => setLikes([...likes, player.id])}>
              <LinearGradient colors={violet} style={styles.circle}><Heart color="white" fill="white" size={32} /></LinearGradient>
            </Pressable>
          </View>
        </> : <View style={[box, { minHeight: 330, justifyContent: 'center', alignItems: 'center' }]}>
          <Label bold size={20}>No more players to show</Label>
          <Action title="Reset demo" onPress={() => { setLikes([]); apply(defaults); }} />
        </View>}
      </View>
      {wide && <View style={{ width: '42%' }}><Filters key={JSON.stringify(prefs)} initial={prefs} apply={apply} /></View>}
    </View>
    {show && !wide && <Modal onRequestClose={() => setShow(false)} animationType="slide">
      <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          <Filters initial={prefs} apply={apply} close={() => setShow(false)} />
        </ScrollView>
      </SafeAreaView>
    </Modal>}
  </ScrollView>;
}

const styles = StyleSheet.create({
  circle: { width: 74, height: 74, borderRadius: 37, borderWidth: 1, borderColor: edge, alignItems: 'center', justifyContent: 'center' },
});
