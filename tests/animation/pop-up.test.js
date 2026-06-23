/**
 * @jest-environment jsdom
 */

const fs = require('fs');
const path = require('path');

const exerciseDir = path.resolve(
  __dirname,
  '../../advanced-html-css/animation/02-pop-up'
);

describe('02-pop-up modal', () => {
  let openButton;
  let closeButton;
  let modalDiv;
  let backdrop;

  beforeEach(() => {
    const html = fs.readFileSync(path.join(exerciseDir, 'index.html'), 'utf-8');
    // Extract body content and set up the DOM
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
    const bodyContent = bodyMatch ? bodyMatch[1] : html;
    // Remove script tags so we load JS manually
    const cleanBody = bodyContent.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
    document.body.innerHTML = cleanBody;

    openButton = document.getElementById('trigger-modal');
    closeButton = document.getElementById('close-modal');
    modalDiv = document.querySelector('.popup-modal');
    backdrop = document.querySelector('.backdrop');

    // Load the script fresh
    jest.resetModules();
    require(path.join(exerciseDir, 'script.js'));
  });

  afterEach(() => {
    document.body.innerHTML = '';
    jest.restoreAllMocks();
  });

  test('required DOM elements exist', () => {
    expect(openButton).not.toBeNull();
    expect(closeButton).not.toBeNull();
    expect(modalDiv).not.toBeNull();
    expect(backdrop).not.toBeNull();
  });

  test('modal and backdrop do not have "show" class initially', () => {
    expect(modalDiv.classList.contains('show')).toBe(false);
    expect(backdrop.classList.contains('show')).toBe(false);
  });

  test('clicking open button adds "show" class to modal and backdrop', () => {
    openButton.click();
    expect(modalDiv.classList.contains('show')).toBe(true);
    expect(backdrop.classList.contains('show')).toBe(true);
  });

  test('clicking close button removes "show" class from modal and backdrop', () => {
    openButton.click();
    expect(modalDiv.classList.contains('show')).toBe(true);

    closeButton.click();
    expect(modalDiv.classList.contains('show')).toBe(false);
    expect(backdrop.classList.contains('show')).toBe(false);
  });

  test('toggling open twice returns to initial state', () => {
    openButton.click();
    openButton.click();
    expect(modalDiv.classList.contains('show')).toBe(false);
    expect(backdrop.classList.contains('show')).toBe(false);
  });

  test('open then close then open cycle works correctly', () => {
    openButton.click();
    expect(modalDiv.classList.contains('show')).toBe(true);

    closeButton.click();
    expect(modalDiv.classList.contains('show')).toBe(false);

    openButton.click();
    expect(modalDiv.classList.contains('show')).toBe(true);
    expect(backdrop.classList.contains('show')).toBe(true);
  });

  test('modal and backdrop toggle in sync', () => {
    openButton.click();
    const modalHasShow = modalDiv.classList.contains('show');
    const backdropHasShow = backdrop.classList.contains('show');
    expect(modalHasShow).toBe(backdropHasShow);

    closeButton.click();
    expect(modalDiv.classList.contains('show')).toBe(
      backdrop.classList.contains('show')
    );
  });
});
