import { Tabs } from 'expo-router';

import { TabIcon } from '@/components/tab-icon';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: '매칭',
          tabBarIcon: (props) => <TabIcon ios="heart.fill" material="favorite" {...props} />,
        }}
      />
      <Tabs.Screen
        name="games"
        options={{
          title: '게임',
          tabBarIcon: (props) => (
            <TabIcon ios="gamecontroller.fill" material="sports_esports" {...props} />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: '채팅',
          tabBarIcon: (props) => <TabIcon ios="bubble.left.fill" material="chat" {...props} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: '프로필',
          tabBarIcon: (props) => <TabIcon ios="person.fill" material="person" {...props} />,
        }}
      />
    </Tabs>
  );
}
