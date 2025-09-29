import { createAction } from '@reduxjs/toolkit'

export default {
  initialState: {},
  action: createAction('Kpi/decKpi'),
  reducers(state) {
    state.kpiUnRead=0;
  },
}
