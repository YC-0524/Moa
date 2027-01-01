import { useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import { ChevronDown, ChevronLeft, Clock, Gamepad2, Globe, Mic, UserRound, type LucideIcon } from 'lucide-react-native';
import { Action, box, IconButton, Label, purple, row } from './ui';

export const defaults = { genres: [] as string[], times: [] as string[], region: 'Any', mic: 'Any', min: 18, max: 60 };
export type Preferences = typeof defaults;

function Group({ icon: Icon, title, value }: { icon: LucideIcon; title: string; value?: string }) {
  return <View style={row}>
    <Icon color="white" size={21} />
    <View style={{ flex: 1 }}><Label bold size={17}>{title}</Label></View>
    {value && <Label>{value}</Label>}
  </View>;
}

function Choices({ options, selected, choose }: {
  options: string[]; selected: string[]; choose: (option: string) => void;
}) {
  const [width, setWidth] = useState(0);
  const fourAcross = options.length === 4 && width >= 316;
  return <View onLayout={e => setWidth(e.nativeEvent.layout.width)} style={[row, { flexWrap: 'wrap', gap: 8 }]}>
    {options.map(option => {
      const active = selected.includes(option);
      return <Pressable key={option} accessibilityRole="button" accessibilityState={{ selected: active }}
        onPress={() => choose(option)} style={{ flexGrow: 1, flexBasis: fourAcross ? '21%' : options.length === 4 ? '42%' : '28%', paddingVertical: 10,
          alignItems: 'center', borderRadius: 14, borderWidth: 1, borderColor: active ? purple : '#84749e',
          backgroundColor: active ? '#8141ee' : '#150f27' }}>
        <Label size={fourAcross ? 13 : 14} bold={active}>{option}</Label>
      </Pressable>;
    })}
  </View>;
}

function AgeRange({ min, max, update }: { min: number; max: number; update: (age: Partial<Preferences>) => void }) {
  const [width, setWidth] = useState(1);
  const handle = useRef<'min' | 'max'>('min');
  const x = (age: number) => (age - 18) / 42 * width;
  function move(position: number) {
    const age = Math.round(18 + position / width * 42);
    update(handle.current === 'min' ? { min: Math.max(18, Math.min(max, age)) } :
      { max: Math.min(60, Math.max(min, age)) });
  }
  return <View style={{ marginHorizontal: 10, height: 32, justifyContent: 'center', touchAction: 'none' }}
    onLayout={e => setWidth(e.nativeEvent.layout.width)}
    onStartShouldSetResponder={() => true}
    onResponderGrant={e => {
      const pos = e.nativeEvent.locationX;
      handle.current = pos < (x(min) + x(max)) / 2 ? 'min' : 'max';
      move(pos);
    }}
    onResponderMove={e => move(e.nativeEvent.locationX)}>
    <View pointerEvents="none" style={{ height: 6, backgroundColor: '#544970', borderRadius: 8 }}>
      <View style={{ left: x(min), width: x(max) - x(min), height: 6, backgroundColor: '#9954ff' }} />
      {[min, max].map((age, i) => <View key={i} style={{ position: 'absolute', left: x(age) - 10, top: -7,
        height: 20, width: 20, borderRadius: 10, backgroundColor: '#eee4ff', borderWidth: 2, borderColor: 'white' }} />)}
    </View>
  </View>;
}

export function Filters({ initial, apply, close }: {
  initial: Preferences; apply: (p: Preferences) => void; close?: () => void;
}) {
  const [p, set] = useState(initial);
  const [regions, show] = useState(false);
  const update = (patch: Partial<Preferences>) => set(current => ({ ...current, ...patch }));
  function toggle(field: 'genres' | 'times', option: string) {
    const list = p[field];
    update({ [field]: list.includes(option) ? list.filter(v => v !== option) : [...list, option] });
  }
  return <View style={{ gap: 12 }}>
    <View style={[row, { minHeight: 42, justifyContent: 'space-between' }]}>
      {close && <IconButton icon={ChevronLeft} label="Back" onPress={close} />}
      <Label size={23} bold>Match filters</Label>
      <Pressable onPress={() => { set(defaults); show(false); }} hitSlop={10}><Label color={purple}>Reset</Label></Pressable>
    </View>
    <View style={box}>
      <Group icon={Gamepad2} title="Game genres" />
      <Choices options={['FPS','RPG','MOBA','Co-op','Survival','Casual']} selected={p.genres} choose={v => toggle('genres', v)} />
    </View>
    <View style={box}>
      <Group icon={UserRound} title="Age range" value={p.min + ' – ' + p.max} />
      <AgeRange min={p.min} max={p.max} update={update} />
    </View>
    <View style={box}>
      <Pressable style={row} onPress={() => show(!regions)} accessibilityRole="button" accessibilityState={{ expanded: regions }}>
        <View style={{ flex: 1 }}><Group icon={Globe} title="Region" value={p.region} /></View>
        <ChevronDown size={19} color="white" />
      </Pressable>
      {regions && <Choices options={['Any','NA West','NA East','Europe','Asia','Oceania']} selected={[p.region]}
        choose={region => { update({ region }); show(false); }} />}
    </View>
    <View style={box}>
      <Group icon={Clock} title="Play time" />
      <Choices options={['Morning','Afternoon','Evening','Late night']} selected={p.times} choose={v => toggle('times', v)} />
    </View>
    <View style={box}>
      <Group icon={Mic} title="Microphone" />
      <Choices options={['Any','Mic on','No mic']} selected={[p.mic]} choose={mic => update({ mic })} />
    </View>
    <Action title="Apply filters" onPress={() => apply(p)} />
  </View>;
}
