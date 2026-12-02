import Solver from '../../../advent-of-code-solver/solver.js';
import { removeEmptyLinesPredicate } from '../../common/array-operations/filter.js';

type ParsedType = number[];

export default class DustyShedSolver extends Solver<ParsedType> {
  constructor(raw_input: string) {
    super(raw_input);
  }

  parse(raw_input: string): ParsedType {
    return raw_input.split('\n').filter(removeEmptyLinesPredicate).map(Number);
  }

  private countOccurrences() {
    return this.input.reduce((acc, curr) => {
      if (!acc.has(curr)) {
        acc.set(curr, 0);
      }
      acc.set(curr, acc.get(curr)! + 1);
      return acc;
    }, new Map<number, number>());
  }

  solvePartOne(): number {
    const counts = this.countOccurrences();

    const sorted_counts = [...counts].sort((a, b) => b[1] - a[1]);

    return sorted_counts[0][0] * sorted_counts[1][0] * sorted_counts[2][0];
  }

  solvePartTwo(): number {
    const counts = this.countOccurrences();

    const sorted_counts = [...counts].sort((a, b) => a[1] - b[1]);

    return sorted_counts[0][0] * sorted_counts[1][0] * sorted_counts[2][0];
  }
}
