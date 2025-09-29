import { createAction } from '@reduxjs/toolkit'

export default {
  initialState: {},
  action: createAction('Kpi/addKpi'),
  reducers(state) {
    if(!Number(state.kpiUnRead)>0){
      state.kpiUnRead=1;
    }
    else{
      state.kpiUnRead++;
    }
    console.log( state.kpiUnRead)
  },
}
