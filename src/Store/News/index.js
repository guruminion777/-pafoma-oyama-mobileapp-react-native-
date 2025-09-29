import { buildSlice } from '@thecodingmachine/redux-toolkit-wrapper'
import GetUnRead from './GetUnRead'
// This state is common to all the "user" module, and can be modified by any "user" reducers
const sliceInitialState = {
  newsUnRead: 0,
}

export default buildSlice('news', [GetUnRead], sliceInitialState).reducer
