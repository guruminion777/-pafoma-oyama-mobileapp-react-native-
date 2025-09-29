import api, { handleError } from '@/Services'

const search = async (text) => {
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

const getPointHistory = async () => {
  const response = await api.get('point/history')
  return response.data
}

const sendPoint = async (submitData) => {
  const response = await api.post('point/send', submitData)
  return response.data
}

export const PointServices = {
  search,
  getPoint,
  getMyPointReceived,
  getPointHistory,
  sendPoint,
}
