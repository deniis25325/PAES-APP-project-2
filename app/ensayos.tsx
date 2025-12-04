import { Stack } from 'expo-router';
import Ensayos from './screens/Ensayos';

export default function EnsayosRoute() {
  return (
    <>
      <Stack.Screen options={{ title: 'Ensayos PAES' }} />
      <Ensayos />
    </>
  );
}
