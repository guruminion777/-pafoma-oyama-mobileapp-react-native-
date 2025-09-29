import { buildAsyncState, buildAsyncReducers, buildAsyncActions } from '@thecodingmachine/redux-toolkit-wrapper'
import { NewsServices } from '@/Services/NewsServices'

export default {
  initialState: buildAsyncState('getUnRead'),
  action: buildAsyncActions('news/getUnRead', NewsServices.getUnReadCount),
  reducers: buildAsyncReducers({
    errorKey: 'getUnRead.error', // Optionally, if you scoped variables, you can use a key with dot notation
    loadingKey: 'getUnRead.loading',
    itemKey: 'newsUnRead',
  }),
}
