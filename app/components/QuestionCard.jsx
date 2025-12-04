import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function QuestionCard({ question, onSelectAnswer, selectedAnswer, showResult }) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.cardBackground }]}>
      <Text style={[styles.questionText, { color: colors.text }]}>
        {question.question}
      </Text>

      <View style={styles.optionsContainer}>
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isCorrect = question.correctAnswer === index;

          let backgroundColor = colors.cardBackground;
          let borderColor = colors.border;

          if (showResult) {
            if (isCorrect) {
              backgroundColor = colors.success;
              borderColor = colors.success;
            } else if (isSelected && !isCorrect) {
              backgroundColor = colors.error;
              borderColor = colors.error;
            }
          } else if (isSelected) {
            backgroundColor = colors.primary;
            borderColor = colors.primary;
          }

          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionButton,
                {
                  backgroundColor,
                  borderColor,
                },
              ]}
              onPress={() => onSelectAnswer(index)}
              disabled={showResult}
            >
              <Text
                style={[
                  styles.optionText,
                  {
                    color: isSelected || (showResult && isCorrect) ? '#FFFFFF' : colors.text,
                  },
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderRadius: 12,
    marginVertical: 10,
  },
  questionText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
    lineHeight: 24,
  },
  optionsContainer: {
    gap: 12,
  },
  optionButton: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 2,
  },
  optionText: {
    fontSize: 16,
  },
});
