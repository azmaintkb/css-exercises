/**
 * @jest-environment jsdom
 */

const fs = require('fs');
const path = require('path');

const exerciseDir = path.resolve(
  __dirname,
  '../../advanced-html-css/animation/03-dropdown-menu'
);

describe('03-dropdown-menu', () => {
  let dropdownContainer;
  let menuTitle;
  let dropdownMenu;

  beforeEach(() => {
    const html = fs.readFileSync(path.join(exerciseDir, 'index.html'), 'utf-8');
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
    const bodyContent = bodyMatch ? bodyMatch[1] : html;
    const cleanBody = bodyContent.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
    document.body.innerHTML = cleanBody;

    dropdownContainer = document.querySelector('.dropdown-container');
    menuTitle = document.querySelector('.menu-title');
    dropdownMenu = document.querySelector('.dropdown-menu');

    jest.resetModules();
    require(path.join(exerciseDir, 'script.js'));
  });

  afterEach(() => {
    document.body.innerHTML = '';
    jest.restoreAllMocks();
  });

  test('required DOM elements exist', () => {
    expect(dropdownContainer).not.toBeNull();
    expect(menuTitle).not.toBeNull();
    expect(dropdownMenu).not.toBeNull();
  });

  test('dropdown menu does not have "visible" class initially', () => {
    expect(dropdownMenu.classList.contains('visible')).toBe(false);
  });

  test('clicking menu title toggles "visible" class on dropdown', () => {
    menuTitle.click();
    expect(dropdownMenu.classList.contains('visible')).toBe(true);
  });

  test('clicking menu title twice hides dropdown', () => {
    menuTitle.click();
    expect(dropdownMenu.classList.contains('visible')).toBe(true);
    menuTitle.click();
    expect(dropdownMenu.classList.contains('visible')).toBe(false);
  });

  test('clicking outside dropdown removes "visible" class', () => {
    menuTitle.click();
    expect(dropdownMenu.classList.contains('visible')).toBe(true);

    // Simulate a click on the window (outside the dropdown container)
    const outsideClick = new Event('click', { bubbles: true });
    document.body.dispatchEvent(outsideClick);

    expect(dropdownMenu.classList.contains('visible')).toBe(false);
  });

  test('clicking inside dropdown container does not close it', () => {
    menuTitle.click();
    expect(dropdownMenu.classList.contains('visible')).toBe(true);

    // Click on a list item inside the dropdown
    const listItem = dropdownMenu.querySelector('li');
    listItem.click();

    expect(dropdownMenu.classList.contains('visible')).toBe(true);
  });

  test('dropdown menu contains list items', () => {
    const items = dropdownMenu.querySelectorAll('li');
    expect(items.length).toBe(5);
  });

  test('dropdown items have expected text content', () => {
    const items = dropdownMenu.querySelectorAll('li');
    const texts = Array.from(items).map((li) => li.textContent.trim());
    expect(texts).toEqual(['ITEM 1', 'ITEM 2', 'ITEM 3', 'ITEM 4', 'ITEM 5']);
  });

  test('clicking child of menu title does not toggle if target differs from currentTarget', () => {
    // The script checks e.target === e.currentTarget, so clicking a child
    // element of menuTitle should NOT toggle the menu. Let's add a child.
    const span = document.createElement('span');
    span.textContent = 'inner';
    menuTitle.appendChild(span);

    span.click();
    expect(dropdownMenu.classList.contains('visible')).toBe(false);
  });

  test('multiple outside clicks keep dropdown hidden', () => {
    menuTitle.click();
    expect(dropdownMenu.classList.contains('visible')).toBe(true);

    const outsideClick = new Event('click', { bubbles: true });
    document.body.dispatchEvent(outsideClick);
    expect(dropdownMenu.classList.contains('visible')).toBe(false);

    // Another outside click should not cause errors
    const outsideClick2 = new Event('click', { bubbles: true });
    document.body.dispatchEvent(outsideClick2);
    expect(dropdownMenu.classList.contains('visible')).toBe(false);
  });
});
