import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { MYFONTS_BESTSELLERS } from '../../data/fonts';
import { FontSelector } from './FontSelector';

describe('FontSelector', () => {
  it('renders all best-selling font cards with MyFonts specimen images and selects on click', async () => {
    const user = userEvent.setup();
    const onSelectFont = vi.fn();

    render(
      <FontSelector
        fonts={MYFONTS_BESTSELLERS}
        selectedFontId={MYFONTS_BESTSELLERS[0].id}
        onSelectFont={onSelectFont}
        apiUrl="https://render.test/font_rend.php"
      />,
    );

    expect(
      screen.getByText(`${MYFONTS_BESTSELLERS.length} of ${MYFONTS_BESTSELLERS.length} families`),
    ).toBeInTheDocument();

    const firstCard = screen.getByRole('button', { name: /Select Neue Helvetica/i });
    expect(firstCard).toHaveAttribute('aria-pressed', 'true');

    const recoletaCard = screen.getByRole('button', { name: /Select Recoleta/i });
    expect(recoletaCard).toHaveAttribute('aria-pressed', 'false');

    const recoletaImg = screen.getByRole('img', { name: 'Recoleta' });
    expect(recoletaImg.getAttribute('src')).toContain('https://render.test/font_rend.php?');
    expect(recoletaImg.getAttribute('src')).toContain('id=84c3d373d44cf40fe3ceff6c92f46c5f');

    await user.click(recoletaCard);
    expect(onSelectFont).toHaveBeenCalledWith('84c3d373d44cf40fe3ceff6c92f46c5f');
  });

  it('filters fonts by category pill and search query, with empty-state reset', async () => {
    const user = userEvent.setup();

    render(
      <FontSelector
        fonts={MYFONTS_BESTSELLERS}
        selectedFontId={MYFONTS_BESTSELLERS[0].id}
        onSelectFont={vi.fn()}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Serif' }));
    expect(screen.getByRole('button', { name: /Select Recoleta/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Select Minion/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Select Neue Helvetica/i })).not.toBeInTheDocument();

    const searchInput = screen.getByLabelText(/Filter fonts by name or foundry/i);
    await user.type(searchInput, 'Latinotype');
    expect(screen.getByRole('button', { name: /Select Recoleta/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Select Minion/i })).not.toBeInTheDocument();

    await user.clear(searchInput);
    await user.type(searchInput, 'xyznonexistent');
    expect(screen.getByRole('status')).toHaveTextContent(/No best-selling fonts match/i);

    await user.click(screen.getByRole('button', { name: /Clear filters/i }));
    expect(screen.getByRole('button', { name: /Select Neue Helvetica/i })).toBeInTheDocument();
  });
});
