import { Stack } from 'expo-router';
import ChatScreen from './screens/ChatScreen';

export default function ChatRoute() {
  return (
    <>
      <Stack.Screen options={{ title: 'Chat IA' }} />
      <ChatScreen />
    </>
  );
}
