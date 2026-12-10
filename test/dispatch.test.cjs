const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { createMockDispatch } = require('..');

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

  it('returns the first action with the requested type', () => {
    const mock = createMockDispatch();
    const action = { type: 'target', data: 'first' };

    mock.dispatch({ type: 'other' });
    mock.dispatch(action);
    mock.dispatch({ type: 'target', data: 'second' });

    assert.equal(mock.getAction('target'), action);
  });

  it('reports whether an action type was dispatched', () => {
    const mock = createMockDispatch();
    assert.equal(mock.isActionTypeDispatched('target'), false);

    mock.dispatch({ type: 'target' });
    assert.equal(mock.isActionTypeDispatched('target'), true);
  });

  it('checks nested data and action type when matching a dispatched action', () => {
    const mock = createMockDispatch();
    assert.equal(mock.isActionDispatched({ type: 'target' }), false);

    mock.dispatch({ type: 'target', data: { value: 1 } });

    assert.equal(mock.isActionDispatched({ type: 'target', data: { value: 1 } }), true);
    assert.equal(mock.isActionDispatched({ type: 'target', data: { value: 2 } }), false);
    assert.equal(mock.isActionDispatched({ type: 'target', data: { other: 1 } }), false);
    assert.equal(mock.isActionDispatched({ type: 'other', data: { value: 1 } }), false);
  });
});
