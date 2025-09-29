import api from '@/Services'

const getListStaffAssessment = async () => {
  const response = await api.get('behaviors')
  return response.data
}

const getStaffAssessmentDetail = async data => {
  const response = await api.get(`behaviors/users/${data.userId}/${data.eventId}`)
  return response.data
}
const getStaffAssessmentEvaluation = async () => {
  const response = await api.get('behaviors/me')
  return response.data
}

const submitEvaluations = async data => {
  const response = await api.post(`behaviors/users/${data.userId}/${data.eventId}/evaluate`, data.submitData)
  return response.data
}

const submitEvaluationsDraft = async data => {
    const response = await api.post(`behaviors/users/${data.userId}/${data.eventId}/evaluate-draft`, data.submitData)
    return response.data
  }

const getEvaluationOverall = async () => {
  const response = await api.get('behaviors/me/statistics')
  return response.data
}

const getStaffAssessmentEvaluationDetail = async () => {
  const response = await api.get('behaviors/me/evaluations')
  return response.data
}

const getStaffAssessmentEvaluationDetailEvent = async data => {
  const response = await api.get(`behaviors/me/evaluations-event/${data.event_id}/${data.flag}`)
  return response.data
}

const submitSelfEvaluation = async data => {
  const response = await api.post(`behaviors/me/self-evaluate/${data.event_id}`,  data.submitData)
  return response.data
}

const submitSelfEvaluationDraft = async data => {
    const response = await api.post(`behaviors/me/self-evaluate-draft/${data.event_id}`,  data.submitData)
    return response.data
  }
  

const getStaffAssessmentComment = async data => {
    console.log(data)
  const response = await api.get(`behaviors/me/comments?from_home=${data}`)
  return response.data
}

const getApprovedComment = async () => {
  const response = await api.get('behaviors/approved-comments')
  return response.data
}

export const SelfAssessmentService = {
  getListStaffAssessment,
  getStaffAssessmentDetail,
  submitEvaluations,
  submitEvaluationsDraft,
  getEvaluationOverall,
  getStaffAssessmentEvaluation,
  getStaffAssessmentEvaluationDetail,
  getStaffAssessmentEvaluationDetailEvent,
  submitSelfEvaluation,
  submitSelfEvaluationDraft,
  getStaffAssessmentComment,
  getApprovedComment,
}
