/**
 * @jest-environment jsdom
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../..');

function loadHTML(relPath) {
  const html = fs.readFileSync(path.join(ROOT, relPath), 'utf-8');
  document.documentElement.innerHTML = html;
  return document;
}

function getBody(relPath) {
  const html = fs.readFileSync(path.join(ROOT, relPath), 'utf-8');
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  const body = bodyMatch ? bodyMatch[1] : '';
  const cleanBody = body.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
  document.body.innerHTML = cleanBody;
  return document;
}

function getRawHTML(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf-8');
}

// ============================================================
// foundations/intro-to-css
// ============================================================

describe('foundations/intro-to-css/01-css-methods', () => {
  const dir = 'foundations/intro-to-css/01-css-methods';

  test('index.html has DOCTYPE and lang attribute', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/<!DOCTYPE html>/i);
    expect(html).toMatch(/<html\s[^>]*lang="en"/i);
  });

  test('index.html contains div, p, and button elements', () => {
    getBody(`${dir}/index.html`);
    expect(document.querySelector('div')).not.toBeNull();
    expect(document.querySelector('p')).not.toBeNull();
    expect(document.querySelector('button')).not.toBeNull();
  });

  test('index.html has meta viewport tag', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/meta\s[^>]*name="viewport"/i);
  });

  test('solution files exist', () => {
    expect(fs.existsSync(path.join(ROOT, dir, 'solution/solution.html'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, dir, 'solution/solution.css'))).toBe(true);
  });
});

describe('foundations/intro-to-css/02-class-id-selectors', () => {
  const dir = 'foundations/intro-to-css/02-class-id-selectors';

  test('index.html has DOCTYPE', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/<!DOCTYPE html>/i);
  });

  test('index.html contains five numbered paragraphs/divs', () => {
    getBody(`${dir}/index.html`);
    const paragraphs = document.querySelectorAll('p');
    const divs = document.querySelectorAll('div');
    expect(paragraphs.length + divs.length).toBeGreaterThanOrEqual(5);
  });

  test('index.html links to style.css', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/link[^>]*href=["']style\.css["']/i);
  });

  test('style.css exists', () => {
    expect(fs.existsSync(path.join(ROOT, dir, 'style.css'))).toBe(true);
  });
});

describe('foundations/intro-to-css/03-grouping-selectors', () => {
  const dir = 'foundations/intro-to-css/03-grouping-selectors';

  test('index.html has proper structure', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/<!DOCTYPE html>/i);
    expect(html).toMatch(/link[^>]*href=["']style\.css["']/i);
  });

  test('style.css exists', () => {
    expect(fs.existsSync(path.join(ROOT, dir, 'style.css'))).toBe(true);
  });
});

describe('foundations/intro-to-css/04-chaining-selectors', () => {
  const dir = 'foundations/intro-to-css/04-chaining-selectors';

  test('index.html links to style.css', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/link[^>]*href=["']style\.css["']/i);
  });

  test('images directory exists with content', () => {
    const imagesDir = path.join(ROOT, dir, 'images');
    expect(fs.existsSync(imagesDir)).toBe(true);
    const files = fs.readdirSync(imagesDir);
    expect(files.length).toBeGreaterThan(0);
  });
});

describe('foundations/intro-to-css/05-descendant-combinator', () => {
  const dir = 'foundations/intro-to-css/05-descendant-combinator';

  test('index.html has proper structure with nested elements', () => {
    getBody(`${dir}/index.html`);
    const nestedElements = document.querySelectorAll('div div, div p, div li');
    expect(nestedElements.length).toBeGreaterThan(0);
  });

  test('style.css exists', () => {
    expect(fs.existsSync(path.join(ROOT, dir, 'style.css'))).toBe(true);
  });
});

// ============================================================
// foundations/cascade
// ============================================================

describe('foundations/cascade/01-cascade-fix', () => {
  const dir = 'foundations/cascade/01-cascade-fix';

  test('index.html has buttons with classes and IDs', () => {
    getBody(`${dir}/index.html`);
    const confirmBtn = document.getElementById('confirm-button');
    const cancelBtn = document.getElementById('cancel-button');
    expect(confirmBtn).not.toBeNull();
    expect(cancelBtn).not.toBeNull();
    expect(confirmBtn.classList.contains('button')).toBe(true);
    expect(cancelBtn.classList.contains('button')).toBe(true);
  });

  test('index.html has paragraphs with para class', () => {
    getBody(`${dir}/index.html`);
    const paras = document.querySelectorAll('.para');
    expect(paras.length).toBeGreaterThanOrEqual(2);
  });

  test('index.html has nested div structure', () => {
    getBody(`${dir}/index.html`);
    const childDiv = document.querySelector('.child');
    expect(childDiv).not.toBeNull();
    expect(childDiv.closest('.text')).not.toBeNull();
  });
});

// ============================================================
// foundations/block-and-inline
// ============================================================

describe('foundations/block-and-inline/01-margin-and-padding-1', () => {
  const dir = 'foundations/block-and-inline/01-margin-and-padding-1';

  test('index.html has three divs with classes one, two, three', () => {
    getBody(`${dir}/index.html`);
    expect(document.querySelector('.one')).not.toBeNull();
    expect(document.querySelector('.two')).not.toBeNull();
    expect(document.querySelector('.three')).not.toBeNull();
  });

  test('style.css exists', () => {
    expect(fs.existsSync(path.join(ROOT, dir, 'style.css'))).toBe(true);
  });
});

describe('foundations/block-and-inline/02-margin-and-padding-2', () => {
  const dir = 'foundations/block-and-inline/02-margin-and-padding-2';

  test('index.html exists with proper structure', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/<!DOCTYPE html>/i);
  });

  test('style.css exists', () => {
    expect(fs.existsSync(path.join(ROOT, dir, 'style.css'))).toBe(true);
  });
});

// ============================================================
// foundations/flex
// ============================================================

describe('foundations/flex/01-flex-center', () => {
  const dir = 'foundations/flex/01-flex-center';

  test('index.html has container with box child', () => {
    getBody(`${dir}/index.html`);
    const container = document.querySelector('.container');
    const box = document.querySelector('.box');
    expect(container).not.toBeNull();
    expect(box).not.toBeNull();
    expect(container.contains(box)).toBe(true);
  });
});

describe('foundations/flex/02-flex-header', () => {
  const dir = 'foundations/flex/02-flex-header';

  test('index.html exists and links to style.css', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/link[^>]*href=["']style\.css["']/i);
  });
});

describe('foundations/flex/03-flex-header-2', () => {
  const dir = 'foundations/flex/03-flex-header-2';

  test('index.html exists and links to style.css', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/link[^>]*href=["']style\.css["']/i);
  });
});

describe('foundations/flex/04-flex-information', () => {
  const dir = 'foundations/flex/04-flex-information';

  test('index.html has images directory', () => {
    expect(fs.existsSync(path.join(ROOT, dir, 'images'))).toBe(true);
  });

  test('index.html links to style.css', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/link[^>]*href=["']style\.css["']/i);
  });
});

describe('foundations/flex/05-flex-modal', () => {
  const dir = 'foundations/flex/05-flex-modal';

  test('index.html exists and links to style.css', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/link[^>]*href=["']style\.css["']/i);
  });
});

describe('foundations/flex/06-flex-layout', () => {
  const dir = 'foundations/flex/06-flex-layout';

  test('index.html exists and links to style.css', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/link[^>]*href=["']\.?\/?\s*style\.css["']/i);
  });

  test('logo.png exists', () => {
    expect(fs.existsSync(path.join(ROOT, dir, 'logo.png'))).toBe(true);
  });
});

describe('foundations/flex/07-flex-layout-2', () => {
  const dir = 'foundations/flex/07-flex-layout-2';

  test('index.html exists and links to style.css', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/link[^>]*href=["']style\.css["']/i);
  });
});

// ============================================================
// intermediate-html-css
// ============================================================

describe('intermediate-html-css/positioning-grid/01-basic-holy-grail', () => {
  const dir = 'intermediate-html-css/positioning-grid/01-basic-holy-grail';

  test('index.html has holy grail layout elements', () => {
    getBody(`${dir}/index.html`);
    expect(document.querySelector('.header')).not.toBeNull();
    expect(document.querySelector('.sidebar')).not.toBeNull();
    expect(document.querySelector('.nav')).not.toBeNull();
    expect(document.querySelector('.article')).not.toBeNull();
    expect(document.querySelector('.footer')).not.toBeNull();
  });

  test('container wraps all layout elements', () => {
    getBody(`${dir}/index.html`);
    const container = document.querySelector('.container');
    expect(container).not.toBeNull();
    expect(container.querySelector('.header')).not.toBeNull();
    expect(container.querySelector('.footer')).not.toBeNull();
  });
});

describe('intermediate-html-css/advanced-grid/01-responsive-holy-grail', () => {
  const dir = 'intermediate-html-css/advanced-grid/01-responsive-holy-grail';

  test('index.html exists and links to style.css', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/link[^>]*href=["']style\.css["']/i);
  });
});

describe('intermediate-html-css/advanced-grid/02-holy-grail-mockup', () => {
  const dir = 'intermediate-html-css/advanced-grid/02-holy-grail-mockup';

  test('index.html exists and links to style.css', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/link[^>]*href=["']style\.css["']/i);
  });
});

// ============================================================
// advanced-html-css/animation
// ============================================================

describe('advanced-html-css/animation/01-button-hover', () => {
  const dir = 'advanced-html-css/animation/01-button-hover';

  test('index.html has transition-container and button', () => {
    getBody(`${dir}/index.html`);
    const container = document.getElementById('transition-container');
    expect(container).not.toBeNull();
    const button = container.querySelector('button');
    expect(button).not.toBeNull();
  });

  test('index.html links to style.css', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/link[^>]*href=["']style\.css["']/i);
  });
});

describe('advanced-html-css/animation/02-pop-up', () => {
  const dir = 'advanced-html-css/animation/02-pop-up';

  test('index.html has modal structure', () => {
    getBody(`${dir}/index.html`);
    expect(document.querySelector('.backdrop')).not.toBeNull();
    expect(document.querySelector('.popup-modal')).not.toBeNull();
    expect(document.getElementById('trigger-modal')).not.toBeNull();
    expect(document.getElementById('close-modal')).not.toBeNull();
  });

  test('index.html references script.js', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/script\s[^>]*src=["']script\.js["']/i);
  });
});

describe('advanced-html-css/animation/03-dropdown-menu', () => {
  const dir = 'advanced-html-css/animation/03-dropdown-menu';

  test('index.html has dropdown structure', () => {
    getBody(`${dir}/index.html`);
    expect(document.querySelector('.dropdown-container')).not.toBeNull();
    expect(document.querySelector('.menu-title')).not.toBeNull();
    expect(document.querySelector('.dropdown-menu')).not.toBeNull();
  });

  test('dropdown menu has five list items', () => {
    getBody(`${dir}/index.html`);
    const items = document.querySelectorAll('.dropdown-menu li');
    expect(items.length).toBe(5);
  });

  test('index.html references script.js', () => {
    const html = getRawHTML(`${dir}/index.html`);
    expect(html).toMatch(/script\s[^>]*src=["']script\.js["']/i);
  });
});
