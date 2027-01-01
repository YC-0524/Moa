import { Tabs, router } from 'expo-router';
import { House, Search, MessageCircle, UserRound } from 'lucide-react-native';
import { Pressable, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { bg, edge, Label, Logo, muted, purple, row, wideScreen } from '@/components/ui';

const pages = [
  { name: 'index', href: '/', title: 'Home', icon: House },
  { name: 'games', href: '/games', title: 'Games', icon: Search },
  { name: 'chat', href: '/chat', title: 'Chat', icon: MessageCircle },
  { name: 'profile', href: '/profile', title: 'Me', icon: UserRound },
] as const;

export default function TabLayout() {
  const wide = useWindowDimensions().width >= wideScreen;
  const insets = useSafeAreaInsets();
  return <Tabs screenOptions={{ headerShown: false, sceneStyle: { paddingTop: insets.top + (wide ? 72 : 0) } }}
    tabBar={({ state }) => (
      <View style={[row, { gap: 0, backgroundColor: bg, borderColor: edge },
        wide ? { position: 'absolute', top: 0, left: 0, right: 0, paddingTop: insets.top, height: 72 + insets.top,
          borderBottomWidth: 1, justifyContent: 'center', gap: 32 } :
          { borderTopWidth: 1, paddingBottom: insets.bottom }]}>
        {wide && <View style={{ position: 'absolute', left: '5%' }}><Logo /></View>}
        {pages.map(({ name, href, title, icon: Icon }) => {
          const active = state.routes[state.index].name === name;
          const color = active ? purple : muted;
          return <Pressable key={name} accessibilityRole="tab" accessibilityState={{ selected: active }}
            onPress={() => router.navigate(href)}
            style={[{ alignItems: 'center', justifyContent: 'center', paddingVertical: 9, gap: 3 },
              wide ? { ...row, paddingHorizontal: 16, backgroundColor: active ? '#271942' : bg, borderRadius: 24 } : { flex: 1 }]}>
            <Icon color={color} size={22} fill={active && name === 'index' ? color : 'none'} />
            <Label size={wide ? 16 : 12} color={color} bold={active}>{title}</Label>
          </Pressable>;
        })}
      </View>
    )}>
    {pages.map(page => <Tabs.Screen key={page.name} name={page.name} options={{ title: page.title }} />)}
  </Tabs>;
}
