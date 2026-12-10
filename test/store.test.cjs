const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { createMockStore } = require('..');
const { emptyStore } = require('../dist/utils/StoreMock');

describe('emptyStore', () => {
  it('returns empty state and allows subscribing', () => {
    const store = emptyStore();

    assert.deepEqual(store.getState(), {});
    assert.equal(typeof store.subscribe(() => {}), 'function');
  });
});

describe('createMockStore', () => {
  it('returns the supplied state', () => {
    const state = {};
    assert.equal(createMockStore(state).getState(), state);
    assert.equal(createMockStore('state').getState(), 'state');
  });

  it('notifies subscribers on dispatch', () => {
    const store = createMockStore({});
    let calls = 0;
    store.subscribe(() => {
      calls += 1;
    });

    store.dispatch({ type: 'target' });

    assert.equal(calls, 1);
  });

  it('exposes dispatch and all action history methods on the store', () => {
    const store = createMockStore('state');
    const action = { type: 'target', data: 'value' };

    assert.equal(store.dispatch(action), action);
    assert.equal(store.getAction(action.type), action);
    assert.deepEqual(store.getActions(), [action]);
    assert.equal(store.isActionDispatched({ ...action }), true);
    assert.equal(store.isActionTypeDispatched(action.type), true);
    assert.equal(store.getState(), 'state');
  });
});
