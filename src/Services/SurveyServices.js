import api, { handleError } from '@/Services'

const getListSurvey = async () => {
  const response = await api.get('survey/list')
  return response.data
}

const getListTestSurvey = async () => {
  const response = await api.get('survey/list-test')
  return response.data
}

const getListTimerSurvey = async () => {
    const response = await api.get('survey/list-timer')
    return response.data
  }

const getDetailSurvey = async id => {
  const response = await api.get(`survey/detail/${id}`)
  return response.data
}

const readingSurvey = async id => {
  const response = await api.post(`survey/is-read/${id}`)
  return response.data
}

const submitSurvey = async submitData => {
  const data = {
    list_items: submitData,
  }
  const response = await api.post('survey/answer', data)
  // console.log(response.data)
  return response.data
}

export const SurveyServices = {
  getListSurvey,
  getListTestSurvey,
  getDetailSurvey,
  submitSurvey,
  readingSurvey,    
  getListTimerSurvey,
}
