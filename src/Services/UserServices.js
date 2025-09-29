import api, { handleError } from '@/Services'

const fetchOne = async userId => {
  if (!userId) {
    return handleError({ message: 'User ID is required' })
  }
  const response = await api.get(`users/${userId}`)
  return response.data
}

const login = async (email, password) => {
  const data = {
    email,
    password,
  }
  const response = await api.post('login', data)
  return response.data
}

const forgotPassword = async email => {
  const data = {
    email,
  }
  const response = await api.post('forgot-password', data)
  return response.data
}

const changePassword = async (otp, password, passwordComfirm) => {
  const data = {
    otp,
    password,
    password_confirmation: passwordComfirm,
  }
  const response = await api.post('password/reset', data)
  return response.data
}
const getRole = async () => {
  const response = await api.get('me')
  return response.data
}
const getIsEnd = async () => {
  const response = await api.get('shifts/me/is-end')
  return response.data
}
const getListQuestion = async () => {
  const response = await api.get('motivation-question/list')
  return response.data
}

const submitAnswer = async (question_id, answer_id) => {
  const data = {
    question_id: question_id,
    answer_id: answer_id,
  }
  const response = await api.post('motivation-question/answer', data)
  return response.data
}
const uploadImageAvatar = async image => {
  const response = await api.post('user/image/upload', image)
  return response.data
}

const getUserProfile = async () => {
  const response = await api.get('user/info')
  return response.data
}

const updateUserProfile = async params => {
  const response = await api.post('user/edit', params)
  return response.data
}
const putFCMToken = async fcmToken => {
  const data = {
    fcm_token: fcmToken,
  }
  const response = await api.post('push_notification', data)
  return response.data
}
const deleteFCMToken = async fcmToken => {
  const data = {
    fcm_token: fcmToken,
  }
  const response = await api.post('remove_fcm_token', data)
  return response.data
}
const getBadgeCount = async () => {
    const response = await api.get('user/badge')
    const count = response.data.success ? response.data.data : 0
  
    if (Platform.OS === 'ios') {
      PushNotificationIOS.setApplicationIconBadgeNumber(count)
    }
  
    return count
  }

export const UserServices = {
  fetchOne,
  login,
  forgotPassword,
  changePassword,
  getRole,
  getIsEnd,
  getListQuestion,
  submitAnswer,
  uploadImageAvatar,
  getUserProfile,
  updateUserProfile,
  putFCMToken,
  deleteFCMToken,
  getBadgeCount,
}
