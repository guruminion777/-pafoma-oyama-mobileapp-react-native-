import { buildSlice } from '@thecodingmachine/redux-toolkit-wrapper'
import AddKpi from './AddKpi'
import DecKpi from './DecKpi'

export default buildSlice('kpi', [AddKpi, DecKpi], {
  initialState: { // set initial state object, including pointUnRead
    kpiUnRead: 0,
  }
}).reducer
