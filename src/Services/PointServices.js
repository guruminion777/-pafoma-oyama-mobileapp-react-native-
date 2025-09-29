import api from '@/Services'

const search = async text => {
  const data = {
    searchName: text,
  }
  const response = await api.post('point/search', data)
  return response.data
}

const getPoint = async () => {
  const response = await api.get('point')
  return response.data
}

const getMyPointReceived = async () => {
  const response = await api.get('point/received')
  return response.data
}

const getUnReadCount = async () => {
  const response = await api.get('news/not-read/count')
  return response.data.success ? response.data.data : 0
}

const getPointHistory = async () => {
  const response = await api.get('point/history')
  return response.data
}

const sendPoint = async submitData => {
  const response = await api.post('point/send', submitData)
  return response.data
}
const getListAttributes = async () => {
  const response = await api.get('point/list/attribute')
  return response.data
}
const getPointHistoryUser = async () => {
  const response = await api.get('point/history/user')
  return response.data
}
const setPointReceivedRead = async id => {
  const response = await api.get(`point/received-read/${id}`)
  return response.data
}
export const PointServices = {
  search,
  getPoint,
  getMyPointReceived,
  getPointHistory,
  getPointHistoryUser,
  sendPoint,
  getListAttributes,
  getUnReadCount,
  setPointReceivedRead,
}
