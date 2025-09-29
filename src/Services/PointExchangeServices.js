import api, { handleError } from '@/Services'

// const reading = async (id) => {
//   const response = await api.post(`manual/is-read/${id}`);
//   return response.data;
// };

const getList = async () => {
  const response = await api.get('point-exchange/list')
  return response.data
}
const getDetailPointExchange = async (id) => {
  const response = await api.get(`point-exchange/detail/${id}`)
  return response.data
}
const exchangePoints = async (text) => {
  const data = {
    product_id: text,
  }
  const response = await api.post('point-exchange', data)
  // console.log('response===>', response)
  return response.data
}
const getPoint = async () => {
  const response = await api.get('point')
  return response.data
}
export const PointExchangeServices = {
  getList,
  getDetailPointExchange,
  exchangePoints,
  getPoint,
}
