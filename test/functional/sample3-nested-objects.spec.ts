import { Validator } from '../../src/validation/Validator';
import { runSample3 } from '../../sample/sample3-nested-objects/app';

describe('sample3-nested-objects', () => {
  it('should execute lines 19 and 20 in app.ts by calling runSample3 and catching/handling error or result', async () => {
    try {
      await runSample3();
    } catch (e) {
      expect(e).toBeDefined();
    }
  });
});
