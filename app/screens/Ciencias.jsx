import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

export default function Ciencias() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useLanguage();

  const sciences = [
    { id: 1, title: t.chemistry, route: '/quimica' },
    { id: 2, title: t.physics, route: '/fisica' },
    { id: 3, title: t.biology, route: '/biologia' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.title, { color: colors.text }]}>
          {t.sciences}
        </Text>

        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Selecciona una materia:
        </Text>

        <View style={styles.menuContainer}>
          {sciences.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.menuButton, { backgroundColor: colors.primary }]}
              onPress={() => router.push(item.route)}
            >
              <Text style={styles.menuButtonText}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  menuContainer: {
    gap: 16,
  },
  menuButton: {
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  menuButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
