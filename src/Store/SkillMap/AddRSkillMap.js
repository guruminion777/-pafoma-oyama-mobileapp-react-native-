import { createAction } from '@reduxjs/toolkit'

export default {
  initialState: {},
  action: createAction('Skillmap/addRSkillMap'),
  reducers(state) {
    if(!Number(state.rSkillMapUnRead)>0){
      state.rSkillMapUnRead=1;
    }
   else{
    state.rSkillMapUnRead++;
   }
    // console.log( state.rSkillMapUnRead);
  },
}
