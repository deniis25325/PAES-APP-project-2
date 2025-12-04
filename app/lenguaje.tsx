import { Stack } from 'expo-router';
import Lenguaje from './screens/Lenguaje';

export default function LenguajeRoute() {
  return (
    <>
      <Stack.Screen options={{ title: 'Lenguaje' }} />
      <Lenguaje />
    </>
  );
}
