import { Stack } from 'expo-router';
import Ciencias from './screens/Ciencias';

export default function CienciasRoute() {
  return (
    <>
      <Stack.Screen options={{ title: 'Ciencias' }} />
      <Ciencias />
    </>
  );
}
