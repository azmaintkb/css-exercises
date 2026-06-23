const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../..');

function readCSS(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf-8');
}

// ============================================================
// foundations/intro-to-css
// ============================================================

describe('foundations/intro-to-css/01-css-methods solution CSS', () => {
  const css = readCSS('foundations/intro-to-css/01-css-methods/solution/solution.css');

  test('targets div selector', () => {
    expect(css).toMatch(/div\s*\{/);
  });

  test('sets background-color', () => {
    expect(css).toMatch(/background-color\s*:/);
  });

  test('sets color, font-size, text-align, font-weight', () => {
    expect(css).toMatch(/\bcolor\s*:/);
    expect(css).toMatch(/font-size\s*:/);
    expect(css).toMatch(/text-align\s*:/);
    expect(css).toMatch(/font-weight\s*:/);
  });
});

describe('foundations/intro-to-css/02-class-id-selectors solution CSS', () => {
  const css = readCSS('foundations/intro-to-css/02-class-id-selectors/solution/solution.css');

  test('uses class selectors', () => {
    expect(css).toMatch(/\.\w+\s*\{/);
  });

  test('uses ID selectors', () => {
    expect(css).toMatch(/#\w+\s*\{/);
  });

  test('sets background-color and font-size', () => {
    expect(css).toMatch(/background-color\s*:/);
    expect(css).toMatch(/font-size\s*:/);
  });
});

describe('foundations/intro-to-css/03-grouping-selectors solution CSS', () => {
  const css = readCSS('foundations/intro-to-css/03-grouping-selectors/solution/solution.css');

  test('uses grouped selectors (comma-separated)', () => {
    expect(css).toMatch(/\.\w+\s*,\s*\n?\s*\.\w+\s*\{/);
  });

  test('sets font-family and font-size', () => {
    expect(css).toMatch(/font-family\s*:/);
    expect(css).toMatch(/font-size\s*:/);
  });
});

describe('foundations/intro-to-css/04-chaining-selectors solution CSS', () => {
  const css = readCSS('foundations/intro-to-css/04-chaining-selectors/solution/solution.css');

  test('uses chained class selectors (e.g. .avatar.proportioned)', () => {
    expect(css).toMatch(/\.\w+\.\w+\s*\{/);
  });

  test('sets width and height', () => {
    expect(css).toMatch(/width\s*:/);
    expect(css).toMatch(/height\s*:/);
  });
});

describe('foundations/intro-to-css/05-descendant-combinator solution CSS', () => {
  const css = readCSS('foundations/intro-to-css/05-descendant-combinator/solution/solution.css');

  test('uses descendant combinator', () => {
    expect(css).toMatch(/\.\w+\s+\.\w+\s*\{/);
  });

  test('sets background-color and color', () => {
    expect(css).toMatch(/background-color\s*:/);
    expect(css).toMatch(/\bcolor\s*:/);
  });
});

// ============================================================
// foundations/cascade
// ============================================================

describe('foundations/cascade/01-cascade-fix solution CSS', () => {
  const css = readCSS('foundations/cascade/01-cascade-fix/solution/solution.css');

  test('uses ID selector for confirm button', () => {
    expect(css).toMatch(/#confirm-button\s*\{/);
  });

  test('uses descendant combinator for child', () => {
    expect(css).toMatch(/div\s+\.child\s*\{/);
  });

  test('sets font-weight and font-size', () => {
    expect(css).toMatch(/font-weight\s*:/);
    expect(css).toMatch(/font-size\s*:/);
  });
});

// ============================================================
// foundations/block-and-inline
// ============================================================

describe('foundations/block-and-inline/01-margin-and-padding-1 solution CSS', () => {
  const css = readCSS('foundations/block-and-inline/01-margin-and-padding-1/solution/solution.css');

  test('sets padding and margin properties', () => {
    expect(css).toMatch(/padding\s*:/);
    expect(css).toMatch(/margin\s*:/);
  });

  test('targets .one, .two, .three selectors', () => {
    expect(css).toMatch(/\.one\s*\{/);
    expect(css).toMatch(/\.two\s*\{/);
    expect(css).toMatch(/\.three\s*\{/);
  });

  test('uses margin-left: auto for .three', () => {
    const threeBlock = css.match(/\.three\s*\{[^}]*\}/s);
    expect(threeBlock).not.toBeNull();
    expect(threeBlock[0]).toMatch(/margin-left\s*:\s*auto/);
  });
});

describe('foundations/block-and-inline/02-margin-and-padding-2 solution CSS', () => {
  const css = readCSS('foundations/block-and-inline/02-margin-and-padding-2/solution/solution.css');

  test('sets padding on card, title, content, and button-container', () => {
    expect(css).toMatch(/padding\s*:/);
  });

  test('uses margin for spacing', () => {
    expect(css).toMatch(/margin/);
  });

  test('uses display: block on button', () => {
    expect(css).toMatch(/display\s*:\s*block/);
  });
});

// ============================================================
// foundations/flex
// ============================================================

describe('foundations/flex/01-flex-center solution CSS', () => {
  const css = readCSS('foundations/flex/01-flex-center/solution/solution.css');

  test('uses display: flex', () => {
    expect(css).toMatch(/display\s*:\s*flex/);
  });

  test('uses align-items: center', () => {
    expect(css).toMatch(/align-items\s*:\s*center/);
  });

  test('uses justify-content: center', () => {
    expect(css).toMatch(/justify-content\s*:\s*center/);
  });
});

describe('foundations/flex/02-flex-header solution CSS', () => {
  const css = readCSS('foundations/flex/02-flex-header/solution/solution.css');

  test('uses display: flex', () => {
    expect(css).toMatch(/display\s*:\s*flex/);
  });

  test('uses justify-content: space-between for header', () => {
    expect(css).toMatch(/justify-content\s*:\s*space-between/);
  });

  test('uses gap for spacing', () => {
    expect(css).toMatch(/gap\s*:/);
  });
});

describe('foundations/flex/03-flex-header-2 solution CSS', () => {
  const css = readCSS('foundations/flex/03-flex-header-2/solution/solution.css');

  test('uses display: flex multiple times', () => {
    const matches = css.match(/display\s*:\s*flex/g);
    expect(matches.length).toBeGreaterThanOrEqual(3);
  });

  test('uses justify-content: space-between', () => {
    expect(css).toMatch(/justify-content\s*:\s*space-between/);
  });

  test('uses align-items: center', () => {
    expect(css).toMatch(/align-items\s*:\s*center/);
  });
});

describe('foundations/flex/04-flex-information solution CSS', () => {
  const css = readCSS('foundations/flex/04-flex-information/solution/solution.css');

  test('uses display: flex', () => {
    expect(css).toMatch(/display\s*:\s*flex/);
  });

  test('uses justify-content: center', () => {
    expect(css).toMatch(/justify-content\s*:\s*center/);
  });

  test('uses gap for spacing', () => {
    expect(css).toMatch(/gap\s*:/);
  });
});

describe('foundations/flex/05-flex-modal solution CSS', () => {
  const css = readCSS('foundations/flex/05-flex-modal/solution/solution.css');

  test('uses display: flex for modal layout', () => {
    const matches = css.match(/display\s*:\s*flex/g);
    expect(matches.length).toBeGreaterThanOrEqual(2);
  });

  test('uses flex-shrink: 0 on icon', () => {
    expect(css).toMatch(/flex-shrink\s*:\s*0/);
  });

  test('uses gap for spacing', () => {
    expect(css).toMatch(/gap\s*:/);
  });
});

describe('foundations/flex/06-flex-layout solution CSS', () => {
  const css = readCSS('foundations/flex/06-flex-layout/solution/solution.css');

  test('uses flex-direction: column on body', () => {
    expect(css).toMatch(/flex-direction\s*:\s*column/);
  });

  test('uses flex: 1 for content area', () => {
    expect(css).toMatch(/flex\s*:\s*1/);
  });

  test('uses display: flex multiple times', () => {
    const matches = css.match(/display\s*:\s*flex/g);
    expect(matches.length).toBeGreaterThanOrEqual(3);
  });
});

describe('foundations/flex/07-flex-layout-2 solution CSS', () => {
  const css = readCSS('foundations/flex/07-flex-layout-2/solution/solution.css');

  test('uses flex-direction: column on body', () => {
    expect(css).toMatch(/flex-direction\s*:\s*column/);
  });

  test('uses flex-wrap: wrap for card container', () => {
    expect(css).toMatch(/flex-wrap\s*:\s*wrap/);
  });

  test('uses flex-shrink: 0 on sidebar', () => {
    expect(css).toMatch(/flex-shrink\s*:\s*0/);
  });

  test('uses flex: 1 for body area', () => {
    expect(css).toMatch(/flex\s*:\s*1/);
  });
});

// ============================================================
// intermediate-html-css
// ============================================================

describe('intermediate-html-css/positioning-grid/01-basic-holy-grail solution CSS', () => {
  const css = readCSS('intermediate-html-css/positioning-grid/01-basic-holy-grail/solution/solution.css');

  test('uses display: grid', () => {
    expect(css).toMatch(/display\s*:\s*grid/);
  });

  test('uses grid-template-columns', () => {
    expect(css).toMatch(/grid-template-columns\s*:/);
  });

  test('uses grid-template-rows', () => {
    expect(css).toMatch(/grid-template-rows\s*:/);
  });

  test('uses grid-column for spanning', () => {
    expect(css).toMatch(/grid-column\s*:/);
  });

  test('uses grid-row for spanning', () => {
    expect(css).toMatch(/grid-row\s*:/);
  });

  test('uses gap', () => {
    expect(css).toMatch(/gap\s*:/);
  });
});

describe('intermediate-html-css/advanced-grid/01-responsive-holy-grail solution CSS', () => {
  const css = readCSS('intermediate-html-css/advanced-grid/01-responsive-holy-grail/solution/solution.css');

  test('uses display: grid', () => {
    expect(css).toMatch(/display\s*:\s*grid/);
  });

  test('uses fr units in grid-template-columns', () => {
    expect(css).toMatch(/grid-template-columns\s*:.*\dfr/);
  });

  test('uses grid-column for spanning', () => {
    expect(css).toMatch(/grid-column\s*:\s*1\s*\/\s*3/);
  });
});

describe('intermediate-html-css/advanced-grid/02-holy-grail-mockup solution CSS', () => {
  const css = readCSS('intermediate-html-css/advanced-grid/02-holy-grail-mockup/solution/solution.css');

  test('uses display: grid multiple times', () => {
    const matches = css.match(/display\s*:\s*grid/g);
    expect(matches.length).toBeGreaterThanOrEqual(3);
  });

  test('uses grid-template-columns with fr units', () => {
    expect(css).toMatch(/grid-template-columns\s*:.*\dfr/);
  });

  test('uses repeat() or auto-fit for responsive grid', () => {
    expect(css).toMatch(/repeat\s*\(/);
  });

  test('uses minmax() for responsive sizing', () => {
    expect(css).toMatch(/minmax\s*\(/);
  });

  test('uses grid-column for spanning', () => {
    expect(css).toMatch(/grid-column\s*:/);
  });

  test('uses grid-row for spanning', () => {
    expect(css).toMatch(/grid-row\s*:/);
  });
});

// ============================================================
// advanced-html-css/animation
// ============================================================

describe('advanced-html-css/animation/01-button-hover solution CSS', () => {
  const css = readCSS('advanced-html-css/animation/01-button-hover/solution/solution.css');

  test('uses transition property', () => {
    expect(css).toMatch(/transition\s*:/);
  });

  test('uses transform on hover', () => {
    expect(css).toMatch(/transform\s*:/);
  });

  test('uses :hover pseudo-class', () => {
    expect(css).toMatch(/:hover\s*\{/);
  });

  test('uses scale transform', () => {
    expect(css).toMatch(/scale\s*\(/);
  });
});

describe('advanced-html-css/animation/02-pop-up solution CSS', () => {
  const css = readCSS('advanced-html-css/animation/02-pop-up/solution/solution.css');

  test('uses transition for animation', () => {
    expect(css).toMatch(/transition\s*:/);
  });

  test('uses transform: translate', () => {
    expect(css).toMatch(/transform\s*:\s*translate\s*\(/);
  });

  test('has .popup-modal.show rule with transform', () => {
    const showBlock = css.match(/\.popup-modal\.show\s*\{[^}]*\}/gs);
    expect(showBlock).not.toBeNull();
    const combined = showBlock.join(' ');
    expect(combined).toMatch(/transform\s*:/);
  });
});

describe('advanced-html-css/animation/03-dropdown-menu solution CSS', () => {
  const css = readCSS('advanced-html-css/animation/03-dropdown-menu/solution/solution.css');

  test('uses @keyframes for animation', () => {
    expect(css).toMatch(/@keyframes\s+\w+/);
  });

  test('uses animation property', () => {
    expect(css).toMatch(/animation\s*:/);
  });

  test('uses transform-origin', () => {
    expect(css).toMatch(/transform-origin\s*:/);
  });

  test('uses scaleY transform in keyframes', () => {
    expect(css).toMatch(/scaleY\s*\(/);
  });

  test('keyframes has 0%, 70%, and 100% steps', () => {
    expect(css).toMatch(/0%\s*\{/);
    expect(css).toMatch(/70%\s*\{/);
    expect(css).toMatch(/100%\s*\{/);
  });
});

// ============================================================
// Exercise CSS files (non-solution) exist and are valid
// ============================================================

describe('exercise CSS files exist and are non-empty', () => {
  const exerciseDirs = [
    'foundations/intro-to-css/04-chaining-selectors',
    'foundations/cascade/01-cascade-fix',
    'foundations/block-and-inline/01-margin-and-padding-1',
    'foundations/block-and-inline/02-margin-and-padding-2',
    'foundations/flex/01-flex-center',
    'foundations/flex/02-flex-header',
    'foundations/flex/03-flex-header-2',
    'foundations/flex/04-flex-information',
    'foundations/flex/05-flex-modal',
    'foundations/flex/07-flex-layout-2',
    'intermediate-html-css/positioning-grid/01-basic-holy-grail',
    'intermediate-html-css/advanced-grid/01-responsive-holy-grail',
    'intermediate-html-css/advanced-grid/02-holy-grail-mockup',
    'advanced-html-css/animation/01-button-hover',
    'advanced-html-css/animation/02-pop-up',
    'advanced-html-css/animation/03-dropdown-menu',
  ];

  test.each(exerciseDirs)('%s/style.css exists and is non-empty', (dir) => {
    const cssPath = path.join(ROOT, dir, 'style.css');
    expect(fs.existsSync(cssPath)).toBe(true);
    const content = fs.readFileSync(cssPath, 'utf-8');
    expect(content.trim().length).toBeGreaterThan(0);
  });
});
