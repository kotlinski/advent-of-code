import DustyShedSolver from '../solver.js';
import { describe, it } from 'node:test';
import { expect } from 'expect';

const input =
  '57\n' +
  '57\n' +
  '55\n' +
  '57\n' +
  '76\n' +
  '78\n' +
  '57\n' +
  '45\n' +
  '43\n' +
  '78\n' +
  '43\n' +
  '76\n' +
  '43\n' +
  '78\n' +
  '57\n' +
  '45\n' +
  '57\n' +
  '76\n' +
  '43\n' +
  '43\n' +
  '76\n';

describe('day 1', () => {
  let solver: DustyShedSolver;
  describe('parser', () => {
    it('should parse the input', () => {
      solver = new DustyShedSolver(input);
      expect(solver.input).toEqual([57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43, 43, 76]);
    });
  });
  describe('part one', () => {
    it(`should equal to 186276`, () => {
      solver = new DustyShedSolver(input);
      const result = solver.solvePartOne();
      expect(result).toEqual(186276);
    });
  });
  describe('part two', () => {
    it(`should equal to 193050`, () => {
      solver = new DustyShedSolver(input);
      const result = solver.solvePartTwo();
      expect(result).toEqual(193050);
    });
  });
});
