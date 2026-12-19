 import {describe, it, expect,toThrow} from 'vitest';
 import {longestString,ispriime} from '../src/example1';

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
 describe('ispriime', () => {
    it('should return true if the number is prime', () => {
        expect(ispriime(2)).toBe(true);
    });
    it('should return false if the number is not prime', () => {
        expect(ispriime(4)).toBe(false);
    });
    it('should throw an error if the input is not a number', () => {
        expect(() => ispriime('hello')).toThrow('Input must be a number');
    });
    it('matches results in an array of prime numbers', () => {
        const numbers = [2,3,4,5];
        const results = numbers.map(ispriime);
        expect(results).toEqual([true,true,false,true]);
    });
    it('detects primes within a filtered List',()=>{
        const nus = [1,2,3,4,5,6,7,8];
        const primes = nus.filter(ispriime);
        expect(primes).toEqual([2,3,5,7]);
    })
    it('throws an error for non-number',()=>{
        const badCall = () => ispriime('hello');
        expect(badCall).toThrow('Input must be a number')
    })
    it('has correct type for results',()=>{
        expect(typeof ispriime(5)).toBe('boolean');
    })
 });