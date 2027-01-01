import { Stack } from 'expo-router';
import { ChatProvider } from '@/components/conversations';

export const unstable_settings = { initialRouteName: 'index' };

export default function ChatLayout() {
  return <ChatProvider><Stack screenOptions={{ headerShown: false }} /></ChatProvider>;
}
