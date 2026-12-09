import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CANVAS_THEMES, DEFAULT_RENDER_SETTINGS, MYFONTS_BESTSELLERS } from '../../data/fonts';
import { CompareTray } from './CompareTray';

describe('CompareTray', () => {
  const lightTheme = CANVAS_THEMES[0];

  it('shows a helpful empty state when no fonts are pinned', () => {
    render(
      <CompareTray
        fonts={[]}
        activeFontId={MYFONTS_BESTSELLERS[0].id}
        text="Hello"
        color="#0f172a"
        canvasTheme={lightTheme}
        settings={DEFAULT_RENDER_SETTINGS}
        onFocusFont={vi.fn()}
        onRemoveFont={vi.fn()}
        onClearAll={vi.fn()}
      />,
    );

    expect(screen.getByText('0 / 4 pinned')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(/Pin up to 4 Best Sellers/i);
    expect(screen.queryByRole('button', { name: /Clear all/i })).not.toBeInTheDocument();
  });

  it('renders pinned fonts side by side and handles focus, remove, and clear actions', async () => {
    const user = userEvent.setup();
    const onFocusFont = vi.fn();
    const onRemoveFont = vi.fn();
    const onClearAll = vi.fn();
    const pinned = [MYFONTS_BESTSELLERS[0], MYFONTS_BESTSELLERS[1]];

    render(
      <CompareTray
        fonts={pinned}
        activeFontId={pinned[0].id}
        text="Side by side"
        color="#c22d1e"
        canvasTheme={lightTheme}
        settings={DEFAULT_RENDER_SETTINGS}
        onFocusFont={onFocusFont}
        onRemoveFont={onRemoveFont}
        onClearAll={onClearAll}
        apiUrl="https://render.test/font_rend.php"
      />,
    );

    expect(screen.getByText('2 / 4 pinned')).toBeInTheDocument();

    const img1 = screen.getByRole('img', { name: `${pinned[0].name} comparison preview: Side by side` });
    const img2 = screen.getByRole('img', { name: `${pinned[1].name} comparison preview: Side by side` });
    expect(img1.getAttribute('src')).toContain(`id=${pinned[0].id}`);
    expect(img2.getAttribute('src')).toContain(`id=${pinned[1].id}`);

    await user.click(screen.getByRole('button', { name: /#02\s*Avenir Next/i }));
    expect(onFocusFont).toHaveBeenCalledWith(pinned[1].id);

    await user.click(screen.getByRole('button', { name: `Remove ${pinned[0].name} from comparison` }));
    expect(onRemoveFont).toHaveBeenCalledWith(pinned[0].id);

    await user.click(screen.getByRole('button', { name: /Clear all/i }));
    expect(onClearAll).toHaveBeenCalledTimes(1);
  });
});
