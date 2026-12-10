const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const DispatchMock = require('../dist/utils/DispatchMock');
const { createMockStore, emptyStore } = require('../dist/utils/StoreMock');

function stubDispatchMock(context) {
  const dispatchMock = {
    dispatch: context.mock.fn(),
    getActions: context.mock.fn(),
    getAction: context.mock.fn(),
    isActionDispatched: context.mock.fn(),
    isActionTypeDispatched: context.mock.fn(),
  };
  context.mock.method(DispatchMock, 'createMockDispatch', () => dispatchMock);
  return dispatchMock;
}

describe('emptyStore', () => {
  it('returns empty state', () => {
    assert.deepEqual(emptyStore().getState(), {});
  });

  it('allows subscribing', () => {
    assert.equal(typeof emptyStore().subscribe(() => {}), 'function');
  });
});

describe('createMockStore', () => {
  it('returns the supplied empty state object', () => {
    const state = {};
    assert.equal(createMockStore(state).getState(), state);
  });

  it('returns the supplied state', () => {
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

  it('passes dispatched actions to the dispatch mock', (context) => {
    const dispatchMock = stubDispatchMock(context);
    const action = { type: 'target' };
    createMockStore({}).dispatch(action);

    assert.equal(dispatchMock.dispatch.mock.callCount(), 1);
    assert.deepEqual(dispatchMock.dispatch.mock.calls[0].arguments, [action]);
  });

  for (const method of ['getActions', 'getAction', 'isActionDispatched', 'isActionTypeDispatched']) {
    it(`exposes ${method} from the dispatch mock`, (context) => {
      const dispatchMock = stubDispatchMock(context);
      assert.equal(createMockStore({})[method], dispatchMock[method]);
    });
  }
});
