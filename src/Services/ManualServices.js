import api, { handleError } from '@/Services'

const reading = async (id) => {
  const response = await api.post(`manual/is-read/${id}`)
  return response.data
}

const getManual = async (category_id = null) => {
  const url = category_id ? `manual/list?category_id=${category_id}` : 'manual/list';
  console.log('url', url);
  const response = await api.get(url);
  
  return response.data;
};
const getManualCategory = async () => {
  const response = await api.get('manual/categories')
  return response.data
}

const getManualDetail = async () => {
  const response = await api.get('manual/list')
  return response.data
}

export const ManualServices = {
  reading,
  getManual,
  getManualCategory
}
