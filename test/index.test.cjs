const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const api = require('..');
const DispatchMock = require('../dist/utils/DispatchMock');
const StoreMock = require('../dist/utils/StoreMock');

describe('package exports', () => {
  it('passes the supplied state to the store factory', (context) => {
    const createMockStore = context.mock.method(StoreMock, 'createMockStore');
    const state = 'state';
    api.createMockStore(state);

    assert.equal(createMockStore.mock.callCount(), 1);
    assert.deepEqual(createMockStore.mock.calls[0].arguments, [state]);
  });

  it('calls the dispatch factory without arguments', (context) => {
    const createMockDispatch = context.mock.method(DispatchMock, 'createMockDispatch');
    api.createMockDispatch();

    assert.equal(createMockDispatch.mock.callCount(), 1);
    assert.deepEqual(createMockDispatch.mock.calls[0].arguments, []);
  });

  it('creates a store with state and action history through the package entry point', () => {
    const store = api.createMockStore('state');
    const action = { type: 'target', data: 'value' };

    assert.equal(store.dispatch(action), action);
    assert.equal(store.getAction(action.type), action);
    assert.deepEqual(store.getActions(), [action]);
    assert.equal(store.isActionDispatched({ ...action }), true);
    assert.equal(store.isActionTypeDispatched(action.type), true);
    assert.equal(store.getState(), 'state');
  });

  it('creates a dispatch mock with action history through the package entry point', () => {
    const dispatchMock = api.createMockDispatch();
    const action = { type: 'target', data: 'value' };
    dispatchMock.dispatch(action);

    assert.equal(dispatchMock.getAction(action.type), action);
    assert.deepEqual(dispatchMock.getActions(), [action]);
    assert.equal(dispatchMock.isActionDispatched(action), true);
    assert.equal(dispatchMock.isActionTypeDispatched(action.type), true);
  });
});
