import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { MYFONTS_BESTSELLERS } from './data/fonts';

describe('App integration', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the #1 MyFonts best seller preview and controls', () => {
    render(
      <App
        initialPangram="Sphinx of black quartz, judge my vow."
        debounceMs={0}
        apiUrl="https://render.test/font_rend.php"
      />,
    );

    expect(screen.getByRole('heading', { name: 'FontPreview' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Neue Helvetica' })).toBeInTheDocument();

    const previewImg = screen.getByRole('img', {
      name: 'Neue Helvetica preview: Sphinx of black quartz, judge my vow.',
    });
    expect(previewImg.getAttribute('src')).toContain(`id=${MYFONTS_BESTSELLERS[0].id}`);
    expect(previewImg.getAttribute('src')).toContain(
      'rt=Sphinx+of+black+quartz%2C+judge+my+vow.',
    );
  });

  it('updates the rendered preview when typing custom text, shuffling pangrams, and selecting fonts', async () => {
    const user = userEvent.setup();

    render(
      <App
        initialPangram="Nymphs blitz quick vex dwarf jog."
        debounceMs={0}
        apiUrl="https://render.test/font_rend.php"
      />,
    );

    const input = screen.getByLabelText(/Custom preview text/i);
    await user.type(input, 'Typography Rules');

    let previewImg = screen.getByRole('img', { name: /Neue Helvetica preview:/i });
    expect(previewImg.getAttribute('src')).toContain('rt=Typography+Rules');

    await user.click(screen.getByRole('button', { name: /Select Recoleta/i }));
    expect(screen.getByRole('heading', { name: 'Recoleta' })).toBeInTheDocument();

    previewImg = screen.getByRole('img', { name: /Recoleta preview: Typography Rules/i });
    expect(previewImg.getAttribute('src')).toContain('id=84c3d373d44cf40fe3ceff6c92f46c5f');

    await user.click(screen.getByRole('button', { name: /Shuffle Pangram/i }));
    expect(input).toHaveValue('');
    previewImg = screen.getByRole('img', { name: /Recoleta preview:/i });
    expect(previewImg.getAttribute('alt')).not.toContain('Nymphs blitz quick vex dwarf jog.');
  });

  it('auto-adjusts ink color for readability when switching from light to dark canvas, then resets cleanly', async () => {
    const user = userEvent.setup();

    render(
      <App
        initialPangram="Pack my box with five dozen liquor jugs."
        debounceMs={0}
        apiUrl="https://render.test/font_rend.php"
      />,
    );

    expect(screen.getByTestId('selected-color-hex')).toHaveTextContent('#0F172A');

    await user.click(screen.getByRole('button', { name: 'Dark' }));
    expect(screen.getByTestId('selected-color-hex')).toHaveTextContent('#F8FAFC');

    const darkImg = screen.getByRole('img', { name: /Neue Helvetica preview:/i });
    expect(darkImg.getAttribute('src')).toContain('fg=f8fafc');
    expect(darkImg.getAttribute('src')).toContain('bg=18181b');

    await user.click(screen.getByRole('button', { name: /Crimson/i }));
    await user.click(screen.getByRole('button', { name: 'Paper' }));
    expect(screen.getByTestId('selected-color-hex')).toHaveTextContent('#E11D48');

    fireEvent.change(screen.getByLabelText(/Font Size/i), { target: { value: '84' } });
    await user.click(screen.getByRole('button', { name: 'Single Line' }));

    const adjustedImg = screen.getByRole('img', { name: /Neue Helvetica preview:/i });
    expect(adjustedImg.getAttribute('src')).toContain('rs=84');
    expect(adjustedImg.getAttribute('src')).toContain('t=s');

    await user.click(screen.getByRole('button', { name: /^Reset$/i }));
    expect(screen.getByTestId('selected-color-hex')).toHaveTextContent('#0F172A');
    const resetImg = screen.getByRole('img', { name: /Neue Helvetica preview:/i });
    expect(resetImg.getAttribute('src')).toContain('rs=56');
    expect(resetImg.getAttribute('src')).toContain('t=pc');
    expect(resetImg.getAttribute('src')).toContain('bg=ffffff');
  });

  it('supports pinning typefaces for side-by-side comparison and keyboard shortcuts', async () => {
    const user = userEvent.setup();

    render(
      <App
        initialPangram="Initial pangram."
        debounceMs={0}
        apiUrl="https://render.test/font_rend.php"
      />,
    );

    // Pin #1 via the stage button -> opens Compare Sheet automatically
    await user.click(screen.getByRole('button', { name: /^Pin$/i }));
    expect(screen.getByRole('heading', { name: /Side-by-Side Proof Sheet/i })).toBeInTheDocument();
    expect(screen.getByText('1 / 4 pinned')).toBeInTheDocument();

    // Pin #2 from the Best Sellers index ledger
    await user.click(screen.getByRole('button', { name: /Pin Avenir Next to comparison/i }));
    expect(screen.getByText('2 / 4 pinned')).toBeInTheDocument();

    // Keyboard shortcuts: ] steps to next typeface, ? opens shortcut bar, Esc closes it
    fireEvent.keyDown(window, { key: ']' });
    expect(screen.getByRole('heading', { name: 'Avenir Next' })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: '[' });
    expect(screen.getByRole('heading', { name: 'Neue Helvetica' })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: '?' });
    expect(screen.getByRole('region', { name: /Keyboard shortcuts/i })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('region', { name: /Keyboard shortcuts/i })).not.toBeInTheDocument();

    // Clear all pinned fonts
    await user.click(screen.getByRole('button', { name: /Clear all/i }));
    expect(screen.getByText('0 / 4 pinned')).toBeInTheDocument();
  });

  it('debounces rapid text changes before issuing new MyFonts image URLs', () => {
    vi.useFakeTimers();

    render(
      <App
        initialPangram="Initial pangram."
        debounceMs={200}
        apiUrl="https://render.test/font_rend.php"
      />,
    );

    const input = screen.getByLabelText(/Custom preview text/i);
    fireEvent.change(input, { target: { value: 'Quick' } });

    expect(
      screen.getByRole('img', { name: /Neue Helvetica preview:/i }).getAttribute('src'),
    ).toContain('rt=Initial+pangram.');

    act(() => {
      vi.advanceTimersByTime(200);
    });

    expect(
      screen.getByRole('img', { name: /Neue Helvetica preview:/i }).getAttribute('src'),
    ).toContain('rt=Quick');
  });
});
