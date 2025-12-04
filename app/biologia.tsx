import { Stack } from 'expo-router';
import Biologia from './screens/Biologia';

export default function BiologiaRoute() {
  return (
    <>
      <Stack.Screen options={{ title: 'Biología' }} />
      <Biologia />
    </>
  );
}
