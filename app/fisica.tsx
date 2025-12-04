import { Stack } from 'expo-router';
import Fisica from './screens/Fisica';

export default function FisicaRoute() {
  return (
    <>
      <Stack.Screen options={{ title: 'Física' }} />
      <Fisica />
    </>
  );
}
