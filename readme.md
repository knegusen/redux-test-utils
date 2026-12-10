# redux-test-utils [![Checks](https://github.com/knegusen/redux-test-utils/actions/workflows/checks.yml/badge.svg?branch=master)](https://github.com/knegusen/redux-test-utils/actions/workflows/checks.yml)

Test utils to simplify testing of containers in redux.

This package supports Redux 4.

## Install

In the terminal execute the following command:

```
$ npm install redux-test-utils --save-dev
```

## How to use

### createMockStore

```js

import { createMockStore } from 'redux-test-utils';

describe('example', () => {
  it('works', () => {
    const state = 'state';
    const store = createMockStore(state);
    const action = {
      type: 'type',
      data: 'data'
    };
    store.dispatch(action);
    
    expect(store.getAction(action.type)).toEqual(action);
    expect(store.getActions()).toEqual([action]);
    expect(store.isActionDispatched(action)).toBe(true);
    expect(store.isActionTypeDispatched(action.type)).toBe(true);
    expect(store.getState()).toBe(state);
  });
});

```

### createMockDispatch

```js

import { createMockDispatch } from 'redux-test-utils';

describe('example', () => {
  it('works', () => {
    const state = 'state';
    const dispatchMock = createMockDispatch();
    const action = {
      type: 'type',
      data: 'data',
    };
    dispatchMock.dispatch(action);

    expect(dispatchMock.getAction(action.type)).toEqual(action);
    expect(dispatchMock.getActions()).toEqual([action]);
    expect(dispatchMock.isActionDispatched(action)).toBe(true);
    expect(dispatchMock.isActionTypeDispatched(action.type)).toBe(true);
  });
});

```

## Development

Use Node.js 22, 24, or 26 and npm.

```sh
npm ci --ignore-scripts
npm test
npm pack --dry-run
```

GitHub Actions runs the checks on pull requests, on pushes to `master`, and weekly. Dependabot opens pull requests for dependency and workflow updates.

The build pins TypeScript and the development copy of Redux to reproduce the JavaScript and type declarations from the 1.0.2 release. When changing either version, compare the build output with the latest published package.
