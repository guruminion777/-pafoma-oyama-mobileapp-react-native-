import { createAction } from '@reduxjs/toolkit'

export default {
  initialState: {},
  action: createAction('Point/addPoint'),
  reducers(state) {
    if(!Number(state.pointUnRead)>0){
      state.pointUnRead=1;
    }
    else{
      state.pointUnRead++;
    }
    console.log( state.pointUnRead)
  },
}
