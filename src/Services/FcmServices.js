/* eslint-disable react-hooks/exhaustive-deps */
import { Platform } from 'react-native'
import { UserServices } from './UserServices'
import messaging from '@react-native-firebase/messaging'
import PushNotificationIOS from '@react-native-community/push-notification-ios'
import PushNotification, { Importance } from 'react-native-push-notification'
import i18n from '../Translations'
import { useEffect, useState } from 'react'
import ScreenName from '@/Navigators/Navigators'
import { Constants } from '../Utils/Constants'
import { useDispatch } from 'react-redux'
import { getIdMe, saveFCM } from '../Utils/Storage'
import AddPoint from '@/Store/Point/AddPoint'
import AddRSkillMap from '@/Store/SkillMap/AddRSkillMap'
import AddNSkillMap from '@/Store/SkillMap/AddNSkillMap'
import AddKpi from '@/Store/Kpi/AddKpi'

export const useFcmServices = (navigation, onNotification) => {
  const dispatch = useDispatch()
  const [currentUserId, setCurrentUserId] = useState()

  useEffect(async () => {
    var currentId = await getIdMe()
    setCurrentUserId(currentId)

    if (currentId) {
      register()
    }
  }, [])

  useEffect(() => {
    createNotificationListeners()
  }, [])

  const register = () => {
    requestPermission()
    getToken()
  }

  const requestPermission = async () => {
    await messaging().requestPermission()
    await messaging().registerDeviceForRemoteMessages()
  }

  const getToken = async () => {
    messaging()
      .getToken()
      .then(token => {
        if (token) {
          // saveTokenToServer(token)
          putFCMToken(token)
          saveFCM(token)
        }
      })
      .catch(error => {
        console.log('[FCMService] getToken rejected ', error)
      })
  }

  const createNotificationListeners = () => {
    PushNotification.configure({
      onRegister: function (token) {
        console.log('TOKEN:', token)
      },
      onNotification: notification => {
        decreaseBadgeNotification()
        const data = notification.data || notification
        const isClicked = notification.userInteraction

        if (isClicked) {
          const type = data.clickAction || data.type

          console.log('NOTIFICATION', notification)
          console.log('DATA: ', data)

          if (type == 'REGISTER_NEW') {
            navigation.navigate(ScreenName.NEWS)
          } else if (type == 'SEND_POINT_PRODUCT') {
            dispatch(AddPoint.action())
            navigation.navigate(ScreenName.MYPOINT)
          } else if (type == 'ADDING_NEW_CONTENT') {
            dispatch(AddPoint.action())
            navigation.navigate(ScreenName.POINT_EXCHANGE)
          } else if (type == 'OPTION_BOX_CANCEL') {
            navigation.navigate(ScreenName.POST_HISTORY)
          } else if (type == 'OPTION_BOX_APPROVED') {
            navigation.navigate(ScreenName.POST_HISTORY)
          } else if (type == 'MANUAL_REGISTRATION_RESULTS') {
            navigation.navigate(ScreenName.MANUAL)
          } else if (type == 'SEND_POINT_BIRTHDAY') {
            navigation.navigate(ScreenName.MY_POINT_HISTORY)
          } else if (type == 'SEND_POINT_JOIN_DAY') {
            navigation.navigate(ScreenName.MY_POINT_HISTORY)
          } else if (type == 'SEND_POINT_CAREERUP') {
            navigation.navigate(ScreenName.MY_POINT_HISTORY)
          } else if (type == 'START_CAREER_UP') {
            navigation.navigate(ScreenName.SELF_ASSESSMENT_EVALUATION_DETAIL)
          } else if (type == 'LIMIT_CAREER_UP') {
            navigation.navigate(ScreenName.SELF_ASSESSMENT_EVALUATION_DETAIL)
          } else if (type == 'APPROVED_CAREER_UP') {
            navigation.navigate(ScreenName.SEFT_ASSESSMENT)
          } else if (type == 'FIRST_APPROVED_CAREER_UP') {
            navigation.navigate(ScreenName.SEFT_ASSESSMENT, { pageIndex: 4 })
          } else if (type == 'SECOND_APPROVED_CAREER_UP') {
            navigation.navigate(ScreenName.SEFT_ASSESSMENT, { pageIndex: 4 })
          } else if (type == 'REGISTER_SKILL_MAP') {
            dispatch(AddRSkillMap.action())
            navigation.navigate(ScreenName.SKILL_CHART)
          } else if (type == 'READY_SKILL_MAP') {
            dispatch(AddNSkillMap.action())
            navigation.navigate(ScreenName.SKILL_CHART, { pageIndex: 2 })
          } else if (type == 'APPROVED_SKILL_CHALLENGE') {
            navigation.navigate(ScreenName.SKILL_CHART, { pageIndex: 4 })
          } else if (type == 'READY_QSC') {
            dispatch(AddKpi.action())
            navigation.navigate(ScreenName.KPI, { pageIndex: 1 })
          } else if (type == 'REGISTER_SKILL_MAP') {
            navigation.navigate(ScreenName.SKILL_CHART, { pageIndex: 1 })
          } else if (type == 'REGISTER_CAREER_UP') {
            navigation.navigate(ScreenName.SEFT_ASSESSMENT)
          } else if (type == 'SURVEY_CREATED') {
            navigation.navigate(ScreenName.QUESTIONNAIRE, { pageIndex: 0 })
          } else if (type == 'SURVEY_TEST_CREATED') {
            navigation.navigate(ScreenName.QUESTIONNAIRE, { pageIndex: 1 })
          } else if (type == 'SURVEY_TIMER_CREATED') {
            navigation.navigate(ScreenName.QUESTIONNAIRETIMER)
          } else if (type == 'POINT_SKILL_MAP') {
            navigation.navigate(ScreenName.MY_POINT_HISTORY)
          } else if (type == 'CAREER_REGISTRATION_RESULTS_SELF') {
            navigation.navigate(ScreenName.SEFT_ASSESSMENT, { pageIndex: 3 })
          } else if (type == 'CAREER_REGISTRATION_RESULTS_OWNER') {
            navigation.navigate(ScreenName.SEFT_ASSESSMENT, { pageIndex: 0 })
          }
          // 自己評価開始
          else if(type == 'CU-1')
          {
            navigation.navigate(ScreenName.SEFT_ASSESSMENT, { pageIndex: 3 })
          }
          // 自己評価締切前リマインド
          else if(type == 'CU-2')
          {
            navigation.navigate(ScreenName.SEFT_ASSESSMENT, { pageIndex: 3 })
          }
          // 自己評価締切前リマインド
          else if(type == 'CU-3')
          {
            navigation.navigate(ScreenName.SEFT_ASSESSMENT, { pageIndex: 3 })
          }
          // 一次評価締切前リマインド
          else if(type == 'CU-5-1')
          {
            navigation.navigate(ScreenName.SEFT_ASSESSMENT)
          }
          // 一次評価締切前リマインド
          else if(type == 'CU-5-2')
          {
            navigation.navigate(ScreenName.SEFT_ASSESSMENT)
          }
          // 二次評価締切前リマインド
          else if(type == 'CU-8-1')
          {
            navigation.navigate(ScreenName.SEFT_ASSESSMENT)
          }
          // 二次評価締切前リマインド
          else if(type == 'CU-8-2')
          {
            navigation.navigate(ScreenName.SEFT_ASSESSMENT)
          }
          // KPI確定ポイント
          else if(type == 'SEND_POINT_KPI') {
            navigation.navigate(ScreenName.KPI, { pageIndex: 0 })
          }
          // QSCチェックが「確定」されると
          else if(type == 'QSC_APPROVE') {
            navigation.navigate(ScreenName.KPI, { pageIndex: 1 })
          }
          // QSCチェックが「確定」されるとポイント通知
          else if(type == 'QSC_POINT_APPROVE') {
            navigation.navigate(ScreenName.MY_POINT_HISTORY)
          }
          // オピニオンBOX検討中されると通知
          else if(type == 'OPTION_BOX_REPLY') {
            navigation.navigate(ScreenName.POST_HISTORY)
          }
        }

        notification.finish(PushNotificationIOS.FetchResult.NoData)
      },
      requestPermissions: false,
      senderID: '',
    })

    PushNotification.channelExists(Constants.CHANNEL_OYAMA_ID, function (exists) {
      if (!exists) {
        PushNotification.createChannel(
          {
            channelId: Constants.CHANNEL_OYAMA_ID,
            channelName: 'My channel',
            channelDescription: 'A channel to categorise your notifications',
            playSound: false,
            soundName: 'default',
            importance: Importance.HIGH,
            vibrate: true,
          },
          created => console.log(`createChannel returned '${created}'`)
        )
      }
    })
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log('Notification clicked!', remoteMessage)

      // Add custom code here to handle the notification click event when the app is opened from closed or background state
    })
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      displayNotification(remoteMessage)
      onNotification()
      console.log('Message handled in the background!', remoteMessage)
    })
    // Foreground state messages
    messaging().onMessage(async remoteMessage => {
      displayNotification(remoteMessage)
      onNotification()
    })
  }

  const onOpenNotification = ({ userFullName, avatarPath, roomId, notificationType, notificationId }) => {
    UserServices.readNotification(notificationId)
      .then(response => {
        if (response.success) {
          // dispatch(UserActions.getUnread.action())
          if (notificationType === Constants.VIDEO_CALL) {
            const fromUserInfo = {
              userFullName,
              avatarPath,
            }
            navigation.navigate(ScreenName.VIDEO_CALL, {
              roomId,
              fromUserInfo,
              isCall: false,
            })
          } else {
            navigation.navigate(ScreenName.NOTIFICATION)
          }
        }
      })
      .catch()
  }

  const decreaseBadgeNotification = () => {
    PushNotification.getApplicationIconBadgeNumber(badge => {
      PushNotificationIOS.setApplicationIconBadgeNumber(badge - 1)
    })
  }

  const displayNotification = remoteMessage => {
    if (Platform.OS === 'ios') {
      PushNotification.getApplicationIconBadgeNumber(badge => {
        PushNotificationIOS.addNotificationRequest({
          id: `${new Date().getTime}`,
          title: remoteMessage.notification.title,
          message: remoteMessage.notification.body,
          userInfo: remoteMessage.data,
          badge: badge + 1,
        })
      })
    } else {
    //   PushNotification.localNotification({
    //     title: remoteMessage.notification.title,
    //     message: remoteMessage.notification.body,
    //     userInfo: remoteMessage.notification.android,
    //     channelId: Constants.CHANNEL_OYAMA_ID,
    //     soundName: 'default',
    //   })
    }
  }

  const saveTokenToServer = token => {
    const data = {
      userId: currentUserId,
      deviceToken: token,
      language: i18n.language,
    }
    try {
      UserServices.saveToken(data)
    } catch (error) {}
  }
  const putFCMToken = token => {
    console.log('TOKEN FCM', token)
    try {
      UserServices.putFCMToken(token).then(res => {
        if (res.success) {
          console.log('UPLOAD FCM TOKEN THÀNH CÔNG :', res.message)
        }
      })
    } catch (error) {}
  }
}
