import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DEFAULT_RENDER_SETTINGS, QUICK_PHRASES } from '../../data/fonts';
import { RenderControls } from './RenderControls';

describe('RenderControls', () => {
  it('handles custom text input, quick phrases, and clear button', async () => {
    const user = userEvent.setup();
    const onCustomTextChange = vi.fn();

    const { rerender } = render(
      <RenderControls
        customText=""
        onCustomTextChange={onCustomTextChange}
        onShufflePangram={vi.fn()}
        settings={DEFAULT_RENDER_SETTINGS}
        onSettingsChange={vi.fn()}
        onReset={vi.fn()}
      />,
    );

    expect(screen.queryByRole('button', { name: /Clear custom text/i })).not.toBeInTheDocument();

    const input = screen.getByLabelText(/Custom preview text/i);
    await user.type(input, 'Hi');
    expect(onCustomTextChange).toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: QUICK_PHRASES[0].label }));
    expect(onCustomTextChange).toHaveBeenLastCalledWith(QUICK_PHRASES[0].text);

    rerender(
      <RenderControls
        customText="Hello"
        onCustomTextChange={onCustomTextChange}
        onShufflePangram={vi.fn()}
        settings={DEFAULT_RENDER_SETTINGS}
        onSettingsChange={vi.fn()}
        onReset={vi.fn()}
      />,
    );

    const clearBtn = screen.getByRole('button', { name: /Clear custom text/i });
    await user.click(clearBtn);
    expect(onCustomTextChange).toHaveBeenLastCalledWith('');
  });

  it('fires shuffle and reset callbacks', async () => {
    const user = userEvent.setup();
    const onShufflePangram = vi.fn();
    const onReset = vi.fn();

    render(
      <RenderControls
        customText=""
        onCustomTextChange={vi.fn()}
        onShufflePangram={onShufflePangram}
        settings={DEFAULT_RENDER_SETTINGS}
        onSettingsChange={vi.fn()}
        onReset={onReset}
      />,
    );

    await user.click(screen.getByRole('button', { name: /Shuffle Pangram/i }));
    expect(onShufflePangram).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: /^Reset$/i }));
    expect(onReset).toHaveBeenCalledTimes(1);
  });

  it('updates font size, render width, layout mode, and DPI scale', async () => {
    const user = userEvent.setup();
    const onSettingsChange = vi.fn();

    render(
      <RenderControls
        customText=""
        onCustomTextChange={vi.fn()}
        onShufflePangram={vi.fn()}
        settings={DEFAULT_RENDER_SETTINGS}
        onSettingsChange={onSettingsChange}
        onReset={vi.fn()}
      />,
    );

    fireEvent.change(screen.getByLabelText(/Font Size/i), { target: { value: '72' } });
    expect(onSettingsChange).toHaveBeenCalledWith({ fontSize: 72 });

    fireEvent.change(screen.getByLabelText(/Render Width/i), { target: { value: '640' } });
    expect(onSettingsChange).toHaveBeenCalledWith({ width: 640 });

    await user.click(screen.getByRole('button', { name: 'Single Line' }));
    expect(onSettingsChange).toHaveBeenCalledWith({ renderMode: 's' });

    await user.click(screen.getByRole('button', { name: '1x' }));
    expect(onSettingsChange).toHaveBeenCalledWith({ scale: 1 });
  });
});
