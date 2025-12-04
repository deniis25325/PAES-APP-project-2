import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import QuestionCard from '../components/QuestionCard';
import lenguajeData from '../data/lenguaje.json';

export default function Lenguaje() {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = lenguajeData[currentQuestionIndex];

  const handleSelectAnswer = (answerIndex) => {
    if (!showResult) {
      setSelectedAnswer(answerIndex);
      setShowResult(true);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < lenguajeData.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.title, { color: colors.text }]}>
          {t.language}
        </Text>

        <Text style={[styles.questionCounter, { color: colors.textSecondary }]}>
          {t.question} {currentQuestionIndex + 1} / {lenguajeData.length}
        </Text>

        <QuestionCard
          question={currentQuestion}
          onSelectAnswer={handleSelectAnswer}
          selectedAnswer={selectedAnswer}
          showResult={showResult}
        />

        <View style={styles.navigationButtons}>
          <TouchableOpacity
            style={[
              styles.navButton,
              {
                backgroundColor: currentQuestionIndex === 0 ? colors.border : colors.primary,
              },
            ]}
            onPress={handlePrevious}
            disabled={currentQuestionIndex === 0}
          >
            <Text style={styles.navButtonText}>{t.previous}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.navButton,
              {
                backgroundColor: currentQuestionIndex === lenguajeData.length - 1 ? colors.border : colors.primary,
              },
            ]}
            onPress={handleNext}
            disabled={currentQuestionIndex === lenguajeData.length - 1}
          >
            <Text style={styles.navButtonText}>{t.next}</Text>
          </TouchableOpacity>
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
  questionCounter: {
    fontSize: 16,
    marginBottom: 20,
  },
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 12,
  },
  navButton: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  navButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
