import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import QuestionCard from '../components/QuestionCard';
import Timer from '../components/Timer';
import matematicasData from '../data/matematicas.json';
import lenguajeData from '../data/lenguaje.json';

export default function Ensayos() {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const [selectedQuestionCount, setSelectedQuestionCount] = useState(null);
  const [isTestStarted, setIsTestStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isTestFinished, setIsTestFinished] = useState(false);
  const [totalTime, setTotalTime] = useState(0);

  const allQuestions = [...matematicasData, ...lenguajeData];

  const handleSelectQuestionCount = (count) => {
    setSelectedQuestionCount(count);
  };

  const handleStartTest = () => {
    setIsTestStarted(true);
    setAnswers(new Array(selectedQuestionCount).fill(null));
  };

  const handleSelectAnswer = (answerIndex) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = selectedAnswer;
    setAnswers(newAnswers);
    setSelectedAnswer(null);

    if (currentQuestionIndex < selectedQuestionCount - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleFinishTest = () => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = selectedAnswer;
    setAnswers(newAnswers);
    setIsTestFinished(true);
  };

  const calculateScore = () => {
    let correct = 0;
    for (let i = 0; i < selectedQuestionCount; i++) {
      if (answers[i] === allQuestions[i].correctAnswer) {
        correct++;
      }
    }
    return {
      correct,
      incorrect: selectedQuestionCount - correct,
    };
  };

  const handleRestartTest = () => {
    setSelectedQuestionCount(null);
    setIsTestStarted(false);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setIsTestFinished(false);
    setTotalTime(0);
  };

  if (isTestFinished) {
    const score = calculateScore();
    const minutes = Math.floor(totalTime / 60);
    const seconds = totalTime % 60;

    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={[styles.title, { color: colors.text }]}>
            {t.yourScore}
          </Text>

          <View style={[styles.scoreCard, { backgroundColor: colors.cardBackground }]}>
            <Text style={[styles.scoreText, { color: colors.success }]}>
              {t.correct}: {score.correct}
            </Text>
            <Text style={[styles.scoreText, { color: colors.error }]}>
              {t.incorrect}: {score.incorrect}
            </Text>
            <Text style={[styles.scoreText, { color: colors.text }]}>
              {t.time}: {minutes}:{seconds.toString().padStart(2, '0')}
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.primary }]}
            onPress={handleRestartTest}
          >
            <Text style={styles.buttonText}>{t.start}</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  if (!isTestStarted) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={[styles.title, { color: colors.text }]}>
            {t.essays}
          </Text>

          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {t.selectQuestions}
          </Text>

          <View style={styles.optionContainer}>
            {[10, 20, 40].map((count) => (
              <TouchableOpacity
                key={count}
                style={[
                  styles.optionButton,
                  {
                    backgroundColor:
                      selectedQuestionCount === count ? colors.primary : colors.cardBackground,
                    borderColor: selectedQuestionCount === count ? colors.primary : colors.border,
                  },
                ]}
                onPress={() => handleSelectQuestionCount(count)}
              >
                <Text
                  style={[
                    styles.optionText,
                    {
                      color: selectedQuestionCount === count ? '#FFFFFF' : colors.text,
                    },
                  ]}
                >
                  {count} preguntas
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {selectedQuestionCount && (
            <TouchableOpacity
              style={[styles.button, { backgroundColor: colors.primary }]}
              onPress={handleStartTest}
            >
              <Text style={styles.buttonText}>{t.start}</Text>
            </TouchableOpacity>
          )}
        </ScrollView>
      </View>
    );
  }

  const currentQuestion = allQuestions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === selectedQuestionCount - 1;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Timer isActive={true} onTimeUpdate={setTotalTime} />

        <Text style={[styles.questionCounter, { color: colors.textSecondary }]}>
          {t.question} {currentQuestionIndex + 1} / {selectedQuestionCount}
        </Text>

        <QuestionCard
          question={currentQuestion}
          onSelectAnswer={handleSelectAnswer}
          selectedAnswer={selectedAnswer}
          showResult={false}
        />

        <View style={styles.navigationButtons}>
          <TouchableOpacity
            style={[
              styles.navButton,
              {
                backgroundColor: selectedAnswer === null ? colors.border : colors.primary,
              },
            ]}
            onPress={isLastQuestion ? handleFinishTest : handleNextQuestion}
            disabled={selectedAnswer === null}
          >
            <Text style={styles.navButtonText}>
              {isLastQuestion ? t.finish : t.next}
            </Text>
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
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  optionContainer: {
    gap: 12,
    marginBottom: 30,
  },
  optionButton: {
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
  },
  optionText: {
    fontSize: 18,
    fontWeight: '600',
  },
  button: {
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  questionCounter: {
    fontSize: 16,
    marginBottom: 20,
  },
  navigationButtons: {
    marginTop: 20,
  },
  navButton: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  navButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  scoreCard: {
    padding: 30,
    borderRadius: 12,
    marginVertical: 30,
    alignItems: 'center',
    gap: 15,
  },
  scoreText: {
    fontSize: 20,
    fontWeight: '600',
  },
});
