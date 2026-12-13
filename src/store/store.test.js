import {describe, expect, it} from 'vitest';
import {dismiss, push, setRange, setSort, store} from './index.js';

describe('Redux store', () => {
  it('has popups and leaderboard slices with sensible defaults', () => {
    const state = store.getState();
    expect(state.popups.list).toEqual([]);
    expect(state.board).toMatchObject({range: 'weekly', sort: 'xp'});
    expect(state.board.rows.length).toBeGreaterThan(0);
  });
  it('push adds a popup with an id, and ignores a second popup of the same kind', () => {
    store.dispatch(push({kind: 'welcome'}));
    store.dispatch(push({kind: 'welcome'}));
    const {list} = store.getState().popups;
    expect(list).toHaveLength(1);
    expect(list[0].id).toBeTruthy();
    store.dispatch(dismiss(list[0].id));
    expect(store.getState().popups.list).toHaveLength(0);
  });
  it('leaderboard filters update the state', () => {
    store.dispatch(setRange('monthly'));
    store.dispatch(setSort('streak'));
    expect(store.getState().board).toMatchObject({range: 'monthly', sort: 'streak'});
  });
});
