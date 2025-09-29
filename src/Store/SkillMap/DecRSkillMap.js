import { createAction } from '@reduxjs/toolkit'

export default {
  initialState: {},
  action: createAction('Skillmap/decRSkillMap'),
  reducers(state) {
    state.rSkillMapUnRead=0;
  },
}
