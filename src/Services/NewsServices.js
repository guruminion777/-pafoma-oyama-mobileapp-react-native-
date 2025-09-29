import { Platform } from 'react-native'
import api from '@/Services'
import PushNotificationIOS from '@react-native-community/push-notification-ios'

const getListNews = async searchText => {
  const path = `news/list?search=${searchText}`
  const response = await api.get(path)

  return response.data
}

const getDetailNews = async id => {
  const response = await api.get(`news/detail/${id}`)
  return response.data
}
const readingNews = async id => {
  const response = await api.post(`news/is-read/${id}`)
  return response.data
}

const getUnReadCount = async () => {
  const response = await api.get('news/not-read/count')
  const count = response.data.success ? response.data.data : 0

  const badgeResponse = await api.get('user/badge')
//   console.log(badgeResponse)
  const badgeCount = badgeResponse.data.success ? badgeResponse.data.data : 0

  console.log("badge count : " + badgeCount)

  if (Platform.OS === 'ios') {
    PushNotificationIOS.setApplicationIconBadgeNumber(badgeCount)
  }

  return count
}

const getNewsConfig = async () => {
  const response = await api.get('news/create')
  return response.data
}

const submitCreateNews = async submitData => {
  const response = await api.post('news/store', submitData)
  return response.data
}

export const NewsServices = {
  getListNews,
  getDetailNews,
  readingNews,
  getUnReadCount,
  getNewsConfig,
  submitCreateNews,
}
