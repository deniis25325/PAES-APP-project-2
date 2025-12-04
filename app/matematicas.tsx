import { Stack } from 'expo-router';
import Matematicas from './screens/Matematicas';

export default function MatematicasRoute() {
  return (
    <>
      <Stack.Screen options={{ title: 'Matemáticas' }} />
      <Matematicas />
    </>
  );
}
