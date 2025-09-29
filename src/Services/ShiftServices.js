import api from '@/Services'

const getListShiftStaff = async day => {
  const response = await api.get(`shifts?day=${day}`)
  return response.data
}

const getHistoryShift = async (month, year) => {
  const response = await api.get(`shifts/me/details?month=${month}&year=${year}`)

  return response.data
}

const getListMyShift = async (month, year) => {
  const response = await api.get(`shifts/me/work-days?month=${month}&year=${year}`)

  return response.data
}

const submitShift = async shift => {
  const data = {
    shifts: shift,
  }
  const response = await api.post('shifts/me', data)

  return response.data
}
const getListQSC = async () => {
  const response = await api.get('qsc')
  return response.data
}
const getListQSCDetail = async (StoreId, before, qsc_check_id) => {
  const response = await api.get(`qsc/storesdetail/${StoreId}?before=${before}&qsc_check_id=${qsc_check_id}`)
  return response.data
}

const getListKPI = async () => {
  const response = await api.get('kpi')
  return response.data
}

const getKPIDetail = async store_id => {
  const response = await api.get(`kpi/${store_id}`)
  return response.data
}

const getKPIDetailWithDate = async (store_id, month, year) => {
  const response = await api.get(`kpi/get?store_id=${store_id}&month=${month}&year=${year}`)
  return response.data
}

const getQSCDetail = async store_id => {
  const response = await api.get(`qsc/${store_id}`)
  return response.data
}

const getKpiRead = async() => {
    const response = await api.get('kpi/get-read')
    return response.data
}

const getQscRead = async() => {
    const response = await api.get('qsc/get-read')
    return response.data
}
const isKpiRead = async() => {
    const response = await api.get('kpi/is-read')
    return response.data
}

const isQscRead = async() => {
    const response = await api.get('qsc/is-read')
    return response.data
}
export const ShiftServices = {
  getListShiftStaff,
  getListMyShift,
  submitShift,
  getHistoryShift,
  getListQSC,
  getListQSCDetail,
  getListKPI,
  getKPIDetail,
  getKPIDetailWithDate,
  getQSCDetail,
  getKpiRead,
  getQscRead,
  isKpiRead,
  isQscRead,
}
