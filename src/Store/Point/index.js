import { buildSlice } from '@thecodingmachine/redux-toolkit-wrapper'
import AddPoint from './AddPoint'
import DecPoint from './DecPoint'

export default buildSlice('point', [AddPoint, DecPoint], {
  initialState: { // set initial state object, including pointUnRead
    pointUnRead: 0,
  }
}).reducer
