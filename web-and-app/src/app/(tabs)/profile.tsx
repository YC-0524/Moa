import { ScrollView, View } from 'react-native';
import { Initial, box, Label, muted, purple } from '@/components/ui';

export default function Profile() {
  return <ScrollView contentContainerStyle={{ alignSelf: 'center', width: '100%', maxWidth: 630, gap: 16, padding: 20 }}>
    <Label size={30} bold>My profile</Label>
    <View style={[box, { alignItems: 'center', paddingVertical: 28 }]}>
      <Initial name="NightOwl" size={108} />
      <Label size={23} bold>NightOwl</Label>
      <Label color={purple}>Online</Label>
      <Label color={muted}>NA West · Evening · Mic on</Label>
    </View>
    <View style={box}><Label bold size={19}>My games</Label><Label>Valorant · Gold 2</Label></View>
  </ScrollView>;
}
