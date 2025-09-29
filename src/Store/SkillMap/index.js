import { buildSlice } from '@thecodingmachine/redux-toolkit-wrapper'
import AddRSkillMap from './AddRSkillMap'
import DecRSkillMap from './DecRSkillMap'
import AddNSkillMap from './AddNSkillMap'
import DecNSkillMap from './DecNSkillMap'

export default buildSlice('SkillMap', [AddRSkillMap, DecRSkillMap, AddNSkillMap, DecNSkillMap], {
  // set initial state object, including pointUnRead
  initialState: {
    rSkillMapUnRead: 0,
    nSkillMapUnRead: 0,
  },
}).reducer
