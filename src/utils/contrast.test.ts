import { describe, expect, it } from 'vitest';
import {
  getContrastRatio,
  getRelativeLuminance,
  getWcagGrade,
  parseHexColor,
} from './contrast';

describe('contrast utilities', () => {
  describe('parseHexColor', () => {
    it('parses 6-digit hex colors with or without hash', () => {
      expect(parseHexColor('#ff0080')).toEqual({ r: 255, g: 0, b: 128 });
      expect(parseHexColor('0f172a')).toEqual({ r: 15, g: 23, b: 42 });
    });

    it('parses 3-digit shorthand hex colors', () => {
      expect(parseHexColor('#fff')).toEqual({ r: 255, g: 255, b: 255 });
      expect(parseHexColor('0a5')).toEqual({ r: 0, g: 170, b: 85 });
    });

    it('returns null for invalid hex colors', () => {
      expect(parseHexColor('invalid')).toBeNull();
      expect(parseHexColor('#12345')).toBeNull();
    });
  });

  describe('getRelativeLuminance', () => {
    it('returns 0 for black and 1 for white', () => {
      expect(getRelativeLuminance({ r: 0, g: 0, b: 0 })).toBe(0);
      expect(getRelativeLuminance({ r: 255, g: 255, b: 255 })).toBe(1);
    });
  });

  describe('getContrastRatio', () => {
    it('computes 21:1 for black on white', () => {
      expect(getContrastRatio('#000000', '#ffffff')).toBe(21);
      expect(getContrastRatio('#ffffff', '#000000')).toBe(21);
    });

    it('computes 1:1 for identical colors or invalid inputs', () => {
      expect(getContrastRatio('#2563eb', '#2563eb')).toBe(1);
      expect(getContrastRatio('nope', '#ffffff')).toBe(1);
    });
  });

  describe('getWcagGrade', () => {
    it('classifies ratios into WCAG tiers', () => {
      expect(getWcagGrade(7.5)).toBe('AAA');
      expect(getWcagGrade(7)).toBe('AAA');
      expect(getWcagGrade(4.5)).toBe('AA');
      expect(getWcagGrade(3.2)).toBe('AA Large');
      expect(getWcagGrade(2.9)).toBe('Fail');
    });
  });
});
