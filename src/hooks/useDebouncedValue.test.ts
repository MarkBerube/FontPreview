import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useDebouncedValue } from './useDebouncedValue';

describe('useDebouncedValue', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('updates immediately when delayMs is 0', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebouncedValue(value, 0),
      { initialProps: { value: 'initial' } },
    );

    expect(result.current).toBe('initial');

    rerender({ value: 'updated' });
    expect(result.current).toBe('updated');
  });

  it('waits for delayMs before updating and cancels intermediate updates', () => {
    vi.useFakeTimers();

    const { result, rerender } = renderHook(
      ({ value }) => useDebouncedValue(value, 200),
      { initialProps: { value: 'hello' } },
    );

    expect(result.current).toBe('hello');

    rerender({ value: 'hello w' });
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(result.current).toBe('hello');

    rerender({ value: 'hello world' });
    act(() => {
      vi.advanceTimersByTime(150);
    });
    expect(result.current).toBe('hello');

    act(() => {
      vi.advanceTimersByTime(50);
    });
    expect(result.current).toBe('hello world');
  });
});
