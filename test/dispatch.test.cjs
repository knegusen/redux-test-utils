const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { createMockDispatch } = require('../dist/utils/DispatchMock');

describe('createMockDispatch', () => {
  it('returns the dispatched action and records actions in order', () => {
    const mock = createMockDispatch();
    const first = { type: 'first' };
    const second = { type: 'second' };

    assert.equal(mock.dispatch(first), first);
    mock.dispatch(second);

    assert.deepEqual(mock.getActions(), [first, second]);
  });

  it('returns undefined for a missing action type', () => {
    assert.equal(createMockDispatch().getAction('missing'), undefined);
  });

  it('returns an action of the requested type when it is the only action', () => {
    const mock = createMockDispatch();
    const action = { type: 'target' };
    mock.dispatch(action);

    assert.equal(mock.getAction('target'), action);
  });

  it('returns the first action with the requested type', () => {
    const mock = createMockDispatch();
    const action = { type: 'target', data: 'first' };

    mock.dispatch({ type: 'other' });
    mock.dispatch(action);
    mock.dispatch({ type: 'target', data: 'second' });

    assert.equal(mock.getAction('target'), action);
  });

  it('returns false for an action type that was not dispatched', () => {
    assert.equal(createMockDispatch().isActionTypeDispatched('target'), false);
  });

  it('returns true for a dispatched action type', () => {
    const mock = createMockDispatch();
    mock.dispatch({ type: 'target' });

    assert.equal(mock.isActionTypeDispatched('target'), true);
  });

  it('does not match an action when nothing was dispatched', () => {
    assert.equal(createMockDispatch().isActionDispatched({ type: 'target' }), false);
  });

  it('matches separate actions with equal nested data', () => {
    const mock = createMockDispatch();
    mock.dispatch({ type: 'target', data: { value: 1 } });

    assert.equal(mock.isActionDispatched({ type: 'target', data: { value: 1 } }), true);
  });

  it('does not match actions with different nested data', () => {
    const mock = createMockDispatch();
    mock.dispatch({ type: 'target', data: { value: 1 } });

    assert.equal(mock.isActionDispatched({ type: 'target', data: { value: 2 } }), false);
    assert.equal(mock.isActionDispatched({ type: 'target', data: { other: 1 } }), false);
  });

  it('does not match actions with different top-level data', () => {
    const mock = createMockDispatch();
    mock.dispatch({ type: 'target', data: 'original' });

    assert.equal(mock.isActionDispatched({ type: 'target', data: 'different' }), false);
  });

  it('does not match actions with different types', () => {
    const mock = createMockDispatch();
    mock.dispatch({ type: 'target', data: { value: 1 } });

    assert.equal(mock.isActionDispatched({ type: 'other', data: { value: 1 } }), false);
  });
});
