import { describe, it, expect } from 'vitest';
import { createTestSchema, questionSchema } from '../validations';

describe('validations', () => {
  it('accepts a valid test payload and applies default settings', () => {
    const result = createTestSchema.safeParse({
      title: '9-sinf Algebra nazorat ishi',
      questions: [
        {
          type: 'open_auto',
          prompt: '$2x = 10$ tenglamani yeching',
          points: 2,
          order_index: 0,
          accepted_answers: ['5'],
        },
      ],
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.duration_minutes).toBe(30);
      expect(result.data.max_violations).toBe(3);
      expect(result.data.shuffle_questions).toBe(true);
    }
  });

  it('rejects titles shorter than 3 characters or empty questions list', () => {
    const shortTitle = createTestSchema.safeParse({
      title: 'Ab',
      questions: [
        { type: 'open_manual', prompt: 'Isbotlang', points: 1, order_index: 0 },
      ],
    });
    expect(shortTitle.success).toBe(false);

    const noQuestions = createTestSchema.safeParse({
      title: 'Geometriya testi',
      questions: [],
    });
    expect(noQuestions.success).toBe(false);
  });

  it('rejects questions with empty prompt or negative points', () => {
    expect(
      questionSchema.safeParse({
        type: 'open_auto',
        prompt: '',
        points: 1,
        order_index: 0,
      }).success
    ).toBe(false);

    expect(
      questionSchema.safeParse({
        type: 'open_auto',
        prompt: '2+2=?',
        points: -1,
        order_index: 0,
      }).success
    ).toBe(false);
  });
});
