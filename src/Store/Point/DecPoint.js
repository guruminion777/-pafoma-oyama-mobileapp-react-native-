import { createAction } from '@reduxjs/toolkit'

export default {
  initialState: {},
  action: createAction('Point/decPoint'),
  reducers(state) {
    state.pointUnRead=0;
  },
}
