import { describe, expect, test, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import App from '../App.jsx';
import { projects } from '../data/projects.js';

vi.mock('@emailjs/browser', () => ({ default: { sendForm: vi.fn(() => Promise.resolve()) } }));

const go = async (hash) => {
  await act(async () => {
    window.location.hash = hash;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
};

const headings = () => screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);

describe('navigation', () => {
  test('Home shows every section on one page', () => {
    render(<App />);
    expect(headings()).toEqual(expect.arrayContaining(['About Me', 'Skills', 'Qualification']));
  });

  test.each([
    ['about', 'About Me'],
    ['skills', 'Skills'],
    ['qualification', 'Qualification'],
  ])('#%s shows only its own section', async (hash, title) => {
    render(<App />);
    await go(hash);
    const sections = document.querySelectorAll('main section.page');
    expect(sections).toHaveLength(1);
    expect(sections[0]).toHaveAttribute('id', hash);
    expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument();
  });

  test('the active nav link is highlighted', async () => {
    render(<App />);
    await go('skills');
    const nav = document.querySelector('header .links');
    expect(nav.querySelector('a.active')).toHaveTextContent('Skills');
  });

  test('an unknown address falls back to Home', async () => {
    render(<App />);
    await go('does-not-exist');
    expect(document.querySelectorAll('main section.page').length).toBeGreaterThan(1);
  });

  test.each(projects.map((p) => [p.id, p]))('#%s opens its case study', async (id, p) => {
    render(<App />);
    await go(id);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(p.h1.join('').trim());
    // Works stays highlighted while reading a case study
    expect(document.querySelector('header .links a.active')).toHaveTextContent('Works');
  });
});

describe('case-study parts', () => {
  test('a filtered link opens the case study on the chosen part', async () => {
    render(<App />);
    await go('walkhadmaa/ai');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('WalKhadmaa');
    expect(document.querySelectorAll('.part-banner')).toHaveLength(3);
    expect([...document.querySelectorAll('.toc-part')].map((e) => e.textContent)).toEqual(['Part 1 · UX/UI design', 'Part 2 · Development', 'Part 3 · AI']);
  });

  test('the AI filter links WalKhadmaa to its AI part', async () => {
    render(<App />);
    await go('works');
    fireEvent.click(screen.getByRole('button', { name: /^AI/ }));
    const link = [...document.querySelectorAll('a.work')].find((a) => a.textContent.includes('WalKhadmaa'));
    expect(link).toHaveAttribute('href', '#walkhadmaa/ai');
  });
});

describe('links', () => {
  test('there is no public CV download (CVs are sent per application)', async () => {
    render(<App />);
    await go('about');
    expect(screen.queryByRole('link', { name: /download cv/i })).toBeNull();
    expect(document.querySelector('a[href$=".pdf"]')).toBeNull();
    expect(screen.getByRole('link', { name: /see case studies/i })).toHaveAttribute('href', '#works');
  });

  test('GitHub and LinkedIn go to the right profiles', () => {
    render(<App />);
    const hrefs = [...document.querySelectorAll('a[href^="https://"]')].map((a) => a.href);
    expect(hrefs).toContain('https://github.com/Oumbarek-Soufiane');
    expect(hrefs).toContain('https://www.linkedin.com/in/oumbarek-soufiane/');
  });
});

describe('theme', () => {
  test('the moon/sun button switches between light and dark', () => {
    render(<App />);
    const root = document.documentElement;
    const before = root.dataset.theme;
    fireEvent.click(screen.getByRole('button', { name: /toggle dark mode/i }));
    expect(root.dataset.theme).not.toBe(before);
  });
});

describe('copy protection', () => {
  const dispatch = (target, type) => {
    const e = new Event(type, { bubbles: true, cancelable: true });
    target.dispatchEvent(e);
    return e.defaultPrevented;
  };

  test('blocks copy, right-click and image dragging on the page', () => {
    render(<App />);
    const text = document.querySelector('main p');
    expect(dispatch(text, 'copy')).toBe(true);
    expect(dispatch(text, 'contextmenu')).toBe(true);
    expect(dispatch(text, 'dragstart')).toBe(true);
  });

  test('still lets visitors type and copy inside the contact form', async () => {
    render(<App />);
    await go('contact');
    const field = document.querySelector('main input, main textarea');
    expect(field).not.toBeNull();
    expect(dispatch(field, 'copy')).toBe(false);
    expect(dispatch(field, 'contextmenu')).toBe(false);
  });

  test('blocks save, print and view-source shortcuts', () => {
    render(<App />);
    for (const key of ['s', 'p', 'u']) {
      const e = new KeyboardEvent('keydown', { key, ctrlKey: true, bubbles: true, cancelable: true });
      document.body.dispatchEvent(e);
      expect(e.defaultPrevented, `Ctrl+${key}`).toBe(true);
    }
  });

  test('Print Screen hides the work behind the shield, then it comes back', () => {
    vi.useFakeTimers();
    render(<App />);
    fireEvent.keyDown(document.body, { key: 'PrintScreen' });
    expect(document.documentElement).toHaveClass('shield');
    act(() => vi.advanceTimersByTime(3000));
    expect(document.documentElement).not.toHaveClass('shield');
    vi.useRealTimers();
  });

  test('leaving the window shields the work until the visitor comes back', () => {
    vi.useFakeTimers();
    render(<App />);
    fireEvent.blur(window);
    act(() => vi.advanceTimersByTime(0));
    expect(document.documentElement).toHaveClass('shield');
    fireEvent.focus(window);
    act(() => vi.advanceTimersByTime(500));
    expect(document.documentElement).not.toHaveClass('shield');
    vi.useRealTimers();
  });

  test('clicking into an embedded video player does not blur the page', () => {
    vi.useFakeTimers();
    render(<App />);
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    frame.focus();
    fireEvent.blur(window);
    act(() => vi.advanceTimersByTime(0));
    expect(document.documentElement).not.toHaveClass('shield');
    frame.remove();
    vi.useRealTimers();
  });
});

describe('works order', () => {
  const mm = (mobile) => vi.spyOn(window, 'matchMedia').mockImplementation((q) => ({
    matches: mobile && q.includes('max-width: 640px'), media: q, onchange: null,
    addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false,
  }));
  const firstCard = () => document.querySelector('#works .work h3').textContent;

  test('leads with WalKhadmaa on phones', () => {
    mm(true);
    window.location.hash = '#works';
    render(<App />);
    expect(firstCard()).toBe('WalKhadmaa');
  });

  test('keeps RaceTimer first on larger screens', () => {
    mm(false);
    window.location.hash = '#works';
    render(<App />);
    expect(firstCard()).toMatch(/RaceTimer/);
  });
});
