import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CANVAS_THEMES, COLOR_SWATCHES } from '../../data/fonts';
import { ColorSelector } from './ColorSelector';

describe('ColorSelector', () => {
  it('renders swatches with active aria-pressed state and triggers onColorChange', async () => {
    const user = userEvent.setup();
    const onColorChange = vi.fn();
    const onThemeChange = vi.fn();

    render(
      <ColorSelector
        swatches={COLOR_SWATCHES}
        selectedColor="#0f172a"
        onColorChange={onColorChange}
        themes={CANVAS_THEMES}
        selectedThemeId="light"
        onThemeChange={onThemeChange}
      />,
    );

    expect(screen.getByTestId('selected-color-hex')).toHaveTextContent('#0F172A');

    const slateBtn = screen.getByRole('button', { name: /Slate Ink/i });
    expect(slateBtn).toHaveAttribute('aria-pressed', 'true');

    const crimsonBtn = screen.getByRole('button', { name: /Crimson/i });
    expect(crimsonBtn).toHaveAttribute('aria-pressed', 'false');

    await user.click(crimsonBtn);
    expect(onColorChange).toHaveBeenCalledWith('#e11d48');
  });

  it('supports picking a custom color via native color input', () => {
    const onColorChange = vi.fn();

    render(
      <ColorSelector
        swatches={COLOR_SWATCHES}
        selectedColor="#0f172a"
        onColorChange={onColorChange}
        themes={CANVAS_THEMES}
        selectedThemeId="light"
        onThemeChange={vi.fn()}
      />,
    );

    const picker = screen.getByLabelText(/Custom ink color/i);
    fireEvent.change(picker, { target: { value: '#123456' } });

    expect(onColorChange).toHaveBeenCalledWith('#123456');
  });

  it('switches canvas themes when theme chips are clicked', async () => {
    const user = userEvent.setup();
    const onThemeChange = vi.fn();

    render(
      <ColorSelector
        swatches={COLOR_SWATCHES}
        selectedColor="#0f172a"
        onColorChange={vi.fn()}
        themes={CANVAS_THEMES}
        selectedThemeId="light"
        onThemeChange={onThemeChange}
      />,
    );

    const lightBtn = screen.getByRole('button', { name: 'Light' });
    const darkBtn = screen.getByRole('button', { name: 'Dark' });

    expect(lightBtn).toHaveAttribute('aria-pressed', 'true');
    expect(darkBtn).toHaveAttribute('aria-pressed', 'false');

    await user.click(darkBtn);
    expect(onThemeChange).toHaveBeenCalledWith('dark');
  });
});
