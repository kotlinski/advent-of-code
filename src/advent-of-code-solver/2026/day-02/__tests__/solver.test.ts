import FulminatingFarmlandSolver from '../solver.js';
import { describe, it } from 'node:test';
import { expect } from 'expect';

const input = 'roygbv\n';

describe('day 2', () => {
  let solver: FulminatingFarmlandSolver;
  describe('parser', () => {
    it('should parse the input', () => {
      solver = new FulminatingFarmlandSolver(input);
      expect(solver.input).toEqual(['r', 'o', 'y', 'g', 'b', 'v']);
    });
  });
  describe('part one', () => {
    it(`should equal to 16 with obbvb`, () => {
      solver = new FulminatingFarmlandSolver('obbvb');
      const result = solver.solvePartOne();
      expect(result).toEqual(16);
    });
    it(`should equal to 11 with roygbv`, () => {
      solver = new FulminatingFarmlandSolver('roygbv');
      const result = solver.solvePartOne();
      expect(result).toEqual(11);
    });
    it(`should equal to 30 with vbgyor`, () => {
      solver = new FulminatingFarmlandSolver('vbgyor');
      const result = solver.solvePartOne();
      expect(result).toEqual(30);
    });
    it(`should equal to 35 with vvvvvv`, () => {
      solver = new FulminatingFarmlandSolver('vvvvvv');
      const result = solver.solvePartOne();
      expect(result).toEqual(35);
    });
  });
  describe('part two', () => {
    it(`should equal to 32 with rybryb`, () => {
      solver = new FulminatingFarmlandSolver('rybryb');
      const result = solver.solvePartTwo();
      expect(result).toEqual(32);
    });
  });
});
