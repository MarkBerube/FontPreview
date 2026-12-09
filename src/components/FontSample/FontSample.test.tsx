import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CANVAS_THEMES, DEFAULT_RENDER_SETTINGS, MYFONTS_BESTSELLERS } from '../../data/fonts';
import { FontSample } from './FontSample';

describe('FontSample', () => {
  const sampleFont = MYFONTS_BESTSELLERS[0];
  const lightTheme = CANVAS_THEMES[0];

  it('renders font metadata, MyFonts link, WCAG contrast badge, and sample image URL', () => {
    render(
      <FontSample
        font={sampleFont}
        text="Pack my box"
        color="#0f172a"
        canvasTheme={lightTheme}
        settings={DEFAULT_RENDER_SETTINGS}
        apiUrl="https://render.test/font_rend.php"
      />,
    );

    expect(screen.getByRole('heading', { name: sampleFont.name })).toBeInTheDocument();
    expect(screen.getByText('#01')).toBeInTheDocument();
    expect(screen.getByText(/Linotype/)).toBeInTheDocument();
    expect(screen.getByText(/59 styles/)).toBeInTheDocument();
    expect(screen.getByText(/AAA/)).toBeInTheDocument();

    const link = screen.getByRole('link', { name: /MyFonts/i });
    expect(link).toHaveAttribute(
      'href',
      `https://www.myfonts.com/collections/${sampleFont.handle}`,
    );

    const img = screen.getByRole('img', { name: `${sampleFont.name} preview: Pack my box` });
    const src = img.getAttribute('src') ?? '';
    expect(src).toContain('https://render.test/font_rend.php?');
    expect(src).toContain(`id=${sampleFont.id}`);
    expect(src).toContain('rt=Pack+my+box');
    expect(src).toContain('fg=0f172a');
    expect(src).toContain('bg=ffffff');
  });

  it('shows a loading indicator until the image finishes loading', () => {
    render(
      <FontSample
        font={sampleFont}
        text="Loading test"
        color="#0f172a"
        canvasTheme={lightTheme}
        settings={DEFAULT_RENDER_SETTINGS}
      />,
    );

    expect(screen.getByRole('status')).toHaveTextContent(/Rendering preview/i);

    const img = screen.getByRole('img');
    fireEvent.load(img);

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('displays an error alert with retry button when the image fails to load', async () => {
    const user = userEvent.setup();

    render(
      <FontSample
        font={sampleFont}
        text="Error test"
        color="#0f172a"
        canvasTheme={lightTheme}
        settings={DEFAULT_RENDER_SETTINGS}
      />,
    );

    const img = screen.getByRole('img');
    fireEvent.error(img);

    expect(screen.getByRole('alert')).toHaveTextContent(/MyFonts renderer did not respond/i);

    await user.click(screen.getByRole('button', { name: /Retry render/i }));

    const retriedImg = screen.getByRole('img');
    expect(retriedImg.getAttribute('src')).toContain('&retry=1');
  });

  it('copies the sample image URL to the clipboard', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(
      <FontSample
        font={sampleFont}
        text="Copy me"
        color="#e11d48"
        canvasTheme={lightTheme}
        settings={DEFAULT_RENDER_SETTINGS}
      />,
    );

    const copyBtn = screen.getByRole('button', { name: /Copy Image URL/i });
    await user.click(copyBtn);

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText.mock.calls[0][0]).toContain(`id=${sampleFont.id}`);
    expect(screen.getByRole('button', { name: /Copied URL!/i })).toBeInTheDocument();
  });

  it('wires prev/next font steppers and pin toggle button', async () => {
    const user = userEvent.setup();
    const onPrevFont = vi.fn();
    const onNextFont = vi.fn();
    const onTogglePin = vi.fn();

    render(
      <FontSample
        font={sampleFont}
        text="Step test"
        color="#0f172a"
        canvasTheme={lightTheme}
        settings={DEFAULT_RENDER_SETTINGS}
        isPinned={false}
        onTogglePin={onTogglePin}
        onPrevFont={onPrevFont}
        onNextFont={onNextFont}
      />,
    );

    await user.click(screen.getByRole('button', { name: /Previous typeface/i }));
    await user.click(screen.getByRole('button', { name: /Next typeface/i }));
    await user.click(screen.getByRole('button', { name: /^Pin$/i }));

    expect(onPrevFont).toHaveBeenCalledTimes(1);
    expect(onNextFont).toHaveBeenCalledTimes(1);
    expect(onTogglePin).toHaveBeenCalledTimes(1);
  });
});
