export const PANGRAMS: readonly string[] = [
  'Nymphs blitz quick vex dwarf jog.',
  'DJs flock by when MTV ax quiz prog.',
  'Big fjords vex quick waltz nymph.',
  'Bawds jog, flick quartz, vex nymph.',
  'Waltz job vexed quick frog nymphs.',
  'Junk MTV quiz graced by fox whelps.',
  'Waltz, bad nymph, for quick jigs vex!',
  'Waltz, nymph, for quick jigs vex Bud!',
  'Fox nymphs grab quick-jived waltz.',
  'Pack my box with five dozen liquor jugs.',
  'Sphinx of black quartz, judge my vow.',
  'The five boxing wizards jump quickly.',
];

export function getRandomPangram(
  exclude?: string,
  randomFn: () => number = Math.random,
): string {
  const candidates = exclude
    ? PANGRAMS.filter((item) => item !== exclude)
    : PANGRAMS;

  const pool = candidates.length > 0 ? candidates : PANGRAMS;
  const index = Math.floor(randomFn() * pool.length);
  return pool[Math.min(Math.max(index, 0), pool.length - 1)];
}
