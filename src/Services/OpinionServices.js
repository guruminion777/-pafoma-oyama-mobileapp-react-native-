import api, { handleError } from '@/Services'

const createOpinion = async (data) => {
  // const data = {
  //   attribute_id: id,
  //   comment_content: text,
  //   image: file,
  // }
  const response = await api.post('lucky-opinion/create', data)
  console.log(response.data)
  return response.data
}
const uploadImage = async (image) => {
  const data = {
    image: image,
  }
  const response = await api.post('lucky-opinion/image/upload', image)
  return response.data
}

const getListAttribute = async () => {
  const response = await api.get('lucky-opinion/attribute/list')
  return response.data
}

const getHistory = async () => {
  const response = await api.get('lucky-opinion/history')
  return response.data
}

const getRead = async() => {
  const response = await api.get('lucky-opinion/get-read')
  return response.data
}

const isRead = async() => {
  const response = await api.get('lucky-opinion/is-read')
  return response.data
}

export const OpinionServices = {
  getListAttribute,
  createOpinion,
  uploadImage,
  getHistory,
  getRead,
  isRead,
}
