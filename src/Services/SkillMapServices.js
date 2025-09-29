/*
 * スキルマップ - フィードバック履歴
 */
import api from '@/Services'

const getUser = async () => {
  const response = await api.get('point')
  console.log('getUser:', response.data.skillMaps)
  return response.data
}

const getRate = async (skill_sheet_id = null) => {
  
  const response = await api.get(`skill-map/rate?skill_sheet_id=${skill_sheet_id}`)

  return response.data
}

const getRateUser = async id => {
  const response = await api.get(`skill-map/rate-challenge-evaluation/${id}`)

  return response.data
}

const getSkillList = async (skill_sheet_id = null) => {
  console.log('getSkillList: skill_sheet_id', skill_sheet_id)
  const response = await api.get(`skill-map/list?skill_sheet_id=${skill_sheet_id}`)
  return response.data
}
const getSkillSubList = async (id, skillSheetId = null) => {
  const data = {
    skill_sheet_id: skillSheetId,
    skill_list_id: id,
  }
  console.log(data)
  const response = await api.post('skill-map/sub-list', data)

  return response.data
}
const getChallenge = async () => {
  const response = await api.get('skill-map/challenge')

  return response.data
}
const getChallengeEvaluation = async () => {
  const response = await api.get('skill-map/challenge-evaluation')

  return response.data
}

const getUserSkillMapList= async () => {
  const response = await api.get('skill-map/user-skillmap')
  return response.data
}

const getSkillMapList= async () => {
  const response = await api.get('skill-map/user-allskillmap')
  return response.data
}

const getChallengeList = async (skill_sheet_id) => {
  console.log('skill_sheet_id:', skill_sheet_id)
  const response = await api.get(`skill-map/challenge-create/${skill_sheet_id}`)

  return response.data
}
const submitChallenge = async (id, notId) => {
  const data = {
    ids: id,
    not_ids: notId,
  }
  const response = await api.post('skill-map/challenge-create', data)
  return response.data
}

const getChallengeEvalutionList = async userid => {
  const response = await api.get(`skill-map/challenge-evaluation/confirm/${userid}`)

  return response.data
}

const submitChallengeEvaluation = async submitData => {
  const response = await api.post(`skill-map/challenge-evaluation/confirm/${submitData.user_id}`, submitData)
  return response.data
}

const getComments = async (fromHome = 0) => {
  const response = await api.get(`skill-map/comments?from_home=${fromHome}`)
  return response.data
}

const getEvaluations = async () => {
  const response = await api.get('skill-map/evaluations')

  return response.data
}

const getPrimeryEvaluator = async () => {
  const response = await api.get('user/primery-evaluator')

  return response.data
}

export const SkillMapServices = {
  getUser,
  getRate,
  getRateUser,
  getSkillList,
  getSkillSubList,
  getChallenge,
  getChallengeEvaluation,
  getChallengeList,
  submitChallenge,
  getChallengeEvalutionList,
  submitChallengeEvaluation,
  getComments,
  getEvaluations,
  getSkillMapList,
  getUserSkillMapList,
  getPrimeryEvaluator
}
