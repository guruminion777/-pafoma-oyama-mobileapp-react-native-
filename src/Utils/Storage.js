import AsyncStorage from '@react-native-async-storage/async-storage'
import { Constants } from './Constants'

export const saveToken = token => {
  AsyncStorage.setItem(Constants.TOKEN, token)
}

export const getToken = () => {
  return AsyncStorage.getItem(Constants.TOKEN)
}
export const removeToken = () => {
  return AsyncStorage.removeItem(Constants.TOKEN)
}

export const saveAnswer = async anwser => {
  return await AsyncStorage.setItem(Constants.ANSWER, anwser)
}
export const getAnswer = async () => {
  return await AsyncStorage.getItem(Constants.ANSWER)
}
export const removeAnswer = () => {
  return AsyncStorage.removeItem(Constants.ANSWER)
}

export const saveIdMe = idMe => {
  AsyncStorage.setItem(Constants.ID_ME, idMe)
}

export const getIdMe = () => {
  return AsyncStorage.getItem(Constants.ID_ME)
}

export const removeIdMe = () => {
  return AsyncStorage.removeItem(Constants.ID_ME)
}

export const saveEmail = email => {
  AsyncStorage.setItem(Constants.EMAIL, email)
}

export const getEmail = () => {
  return AsyncStorage.getItem(Constants.EMAIL)
}

export const removeEmail = () => {
  return AsyncStorage.removeItem(Constants.EMAIL)
}

export const saveFCM = fcm => {
  AsyncStorage.setItem(Constants.FCM, fcm)
}

export const getFCM = () => {
  return AsyncStorage.getItem(Constants.FCM)
}

export const removeFCM = () => {
  return AsyncStorage.removeItem(Constants.FCM)
}
