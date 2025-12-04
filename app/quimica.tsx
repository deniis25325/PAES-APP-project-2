import { Stack } from 'expo-router';
import Quimica from './screens/Quimica';

export default function QuimicaRoute() {
  return (
    <>
      <Stack.Screen options={{ title: 'Química' }} />
      <Quimica />
    </>
  );
}
