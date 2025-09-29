import { createAction } from '@reduxjs/toolkit'

export default {
  initialState: {},
  action: createAction('Skillmap/decNSkillMap'),
  reducers(state) {
    state.nSkillMapUnRead=0;
  },
}
