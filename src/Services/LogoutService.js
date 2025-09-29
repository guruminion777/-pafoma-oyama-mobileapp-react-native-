import { removeToken, getFCM } from '@/Utils/Storage'
import { UserServices } from '@/Services/UserServices'
import ScreenName from '@/Navigators/Navigators'
import { navigate } from '@/Navigators/Root'

const deleteFCMToken = async () => {
  var fcm = await getFCM()

  if (fcm) {
    await UserServices.deleteFCMToken(fcm)
    await removeToken()
  }
}

export const logout = async () => {
  await deleteFCMToken()
  navigate(ScreenName.SPLASHLOGOUT)
}
