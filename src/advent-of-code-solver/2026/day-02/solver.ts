import Solver from '../../../advent-of-code-solver/solver.js';
import { removeEmptyLinesPredicate } from '../../common/array-operations/filter.js';

type ParsedType = string[];
const reference = 'roygbv'.split('');

export default class FulminatingFarmlandSolver extends Solver<ParsedType> {
  constructor(raw_input: string) {
    super(raw_input);
  }

  parse(raw_input: string): ParsedType {
    return raw_input
      .split('\n')
      .filter(removeEmptyLinesPredicate)
      .flatMap((line) => line.split(''));
  }

  solvePartOne(): number {
    const res = this.input.reduce(
      (prev: { val: number; prev: string }, cur: string) => {
        const diff = reference.indexOf(cur) - reference.indexOf(prev.prev);
        return { val: prev.val + (diff > 0 ? diff : diff + 6), prev: cur };
      },
      { val: 0, prev: 'r' },
    );
    return res.val;
  }

  solvePartTwo(): number {
    return 4711;
  }
}
