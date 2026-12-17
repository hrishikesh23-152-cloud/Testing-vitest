 import {describe, it, expect} from 'vitest';
 import {longestString} from '../src/example1';

 describe('longestString', () => {
    it('should return the longest string', () => {
        expect(longestString('hel', 'world')).toBe('world');
    });
    it('return the first string if the strings are equal', () => {
        expect(longestString('hello', 'hello')).toBe('hello');
    });
    it('handle empty strings', () => {
        expect(longestString('', 'world')).toBe('world');
        expect(longestString('hello', '')).toBe('hello');
        expect(longestString('', '')).toBe('');
    });
    it('handle whitespace', () => {
        expect(longestString('hel    ', 'world')).toBe('world');
        expect(longestString('hello ', 'world')).toBe('hello');
        expect(longestString(' hello', 'world')).toBe('hello');
        expect(longestString('hello', ' world')).toBe('hello');
        expect(longestString('hello', ' world')).toBe('hello');
    });
 });