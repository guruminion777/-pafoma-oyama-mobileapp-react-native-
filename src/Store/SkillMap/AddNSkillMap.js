import { createAction } from '@reduxjs/toolkit'

export default {
  initialState: {},
  action: createAction('Skillmap/addNSkillMap'),
  reducers(state) {
    if (!Number(state.nSkillMapUnRead) > 0) {
      state.nSkillMapUnRead = 1
    } else {
      state.nSkillMapUnRead++
    }
    console.log('state.nSkillMapUnRead', state.nSkillMapUnRead)
  },
}
