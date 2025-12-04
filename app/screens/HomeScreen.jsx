import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

export default function HomeScreen() {
  const router = useRouter();
  const { colors, theme, toggleTheme } = useTheme();
  const { t, currentLanguage, toggleLanguage } = useLanguage();

  const menuItems = [
    { id: 1, title: t.mathematics, route: '/matematicas' },
    { id: 2, title: t.language, route: '/lenguaje' },
    { id: 3, title: t.sciences, route: '/ciencias' },
    { id: 4, title: t.essays, route: '/ensayos' },
    { id: 5, title: t.chat, route: '/chat' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.title, { color: colors.text }]}>
          PAES Inteligente
        </Text>

        <View style={styles.settingsContainer}>
          <TouchableOpacity
            style={[styles.settingButton, { backgroundColor: colors.cardBackground }]}
            onPress={toggleTheme}
          >
            <Text style={[styles.settingText, { color: colors.text }]}>
              {theme === 'light' ? t.darkMode : t.lightMode}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.settingButton, { backgroundColor: colors.cardBackground }]}
            onPress={toggleLanguage}
          >
            <Text style={[styles.settingText, { color: colors.text }]}>
              {currentLanguage === 'es' ? 'EN' : 'ES'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.menuContainer}>
          {menuItems.map((item) => (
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
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 30,
  },
  settingsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 30,
  },
  settingButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  settingText: {
    fontSize: 14,
    fontWeight: '600',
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
