import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react-native';

export const bg = '#0d091b', panel = '#1c1531', edge = '#37294f', purple = '#bc91ff', muted = '#bdb4d2';
export const violet = ['#a168ff', '#7032f5'] as const;
export const row = { flexDirection: 'row', alignItems: 'center', gap: 10 } as const;
export const box = { backgroundColor: panel, borderColor: edge, borderWidth: 1, borderRadius: 18, padding: 16, gap: 13 };
export const wideScreen = 900;

export function Label({ children, size = 16, color = 'white', bold = false }: {
  children: ReactNode; size?: number; color?: string; bold?: boolean;
}) {
  return <Text style={{ fontFamily: bold ? 'OutfitBold' : 'Outfit', fontSize: size, color }}>{children}</Text>;
}

export function Logo() {
  return <Text style={{ color: purple, fontFamily: 'OutfitBlack', fontSize: 34, letterSpacing: -2,
    transform: [{ skewX: '-16deg' }, { scaleX: 1.22 }], marginHorizontal: 10 }}>MOA</Text>;
}

export function IconButton({ icon: Icon, label, onPress, filled = false }: {
  icon: LucideIcon; label: string; onPress: () => void; filled?: boolean;
}) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} hitSlop={5}
    style={({ pressed }) => ({ padding: 9, backgroundColor: filled ? '#8042fa' : 'transparent',
      borderRadius: 24, opacity: pressed ? 0.6 : 1 })}>
    <Icon size={23} color="white" />
  </Pressable>;
}

export function Action({ title, onPress }: { title: string; onPress: () => void }) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? .7 : 1 })}>
    <LinearGradient colors={violet} style={{ padding: 14, alignItems: 'center', borderRadius: 15 }}>
      <Label bold size={18}>{title}</Label>
    </LinearGradient>
  </Pressable>;
}

export function Initial({ name, size }: { name: string; size: number }) {
  return <View style={{ width: size, height: size, backgroundColor: '#392459', borderColor: '#72509c',
    borderWidth: 1, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center' }}>
    <Label size={Math.round(size * .46)} bold color={purple}>{name.charAt(0)}</Label>
  </View>;
}
