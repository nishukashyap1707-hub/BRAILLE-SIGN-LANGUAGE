import {describe, expect, it} from 'vitest';
import {isValidEmail, validateAuth, validateContact} from './validation.js';

describe('isValidEmail', () => {
  it.each(['a@b.co', 'asha@example.com'])('accepts %s', (e) => expect(isValidEmail(e)).toBe(true));
  it.each(['', 'asha', 'asha@', '@example.com', 'a b@c.com', 'a@b'])('rejects "%s"', (e) =>
    expect(isValidEmail(e)).toBe(false),
  );
});

describe('validateAuth', () => {
  it('returns no errors for a valid login', () => {
    expect(validateAuth({email: 'a@b.co', pw: '123456'})).toEqual({});
  });
  it('reports a bad email and a short password', () => {
    expect(validateAuth({email: 'nope', pw: '123'})).toEqual({
      email: 'Enter a valid email.',
      pw: 'Password needs 6+ characters.',
    });
  });
  it('only checks the name when registering', () => {
    expect(validateAuth({name: '', email: 'a@b.co', pw: '123456'}, false)).toEqual({});
    expect(validateAuth({name: ' A ', email: 'a@b.co', pw: '123456'}, true).name).toMatch(/name/);
  });
});

describe('validateContact', () => {
  it('accepts a complete message', () => {
    expect(
      validateContact({name: 'Asha', email: 'a@b.co', msg: 'Hello, I have a question.'}),
    ).toEqual({});
  });
  it('rejects short names and messages', () => {
    expect(validateContact({name: 'A', email: 'a@b.co', msg: 'short'})).toEqual({
      name: 'Enter your name.',
      msg: 'Message needs 10+ characters.',
    });
  });
});
