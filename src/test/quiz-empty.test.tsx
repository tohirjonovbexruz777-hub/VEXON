import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { QuizRunner } from '@/components/QuizRunner';

describe('Quiz input safety', () => {
  it('does not crash or render answer controls for an empty question set', () => {
    render(<QuizRunner questions={[]} source="test" />);
    expect(screen.getByRole('status')).toBeDefined();
    expect(screen.queryByRole('radiogroup')).toBeNull();
  });
});