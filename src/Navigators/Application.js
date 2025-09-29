import React, { useEffect, useState, useRef, useCallback } from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { StatusBar, Dimensions, View, Text, TouchableOpacity, Image } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { SkillMapServices } from '@/Services/SkillMapServices'
import { useNavigation } from '@react-navigation/native'
import { logout } from '@/Services/LogoutService'
import { createDrawerNavigator } from '@react-navigation/drawer'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import AntDesign from 'react-native-vector-icons/AntDesign'
import { closeDrawer } from '@/Navigators/Root'

import {
  LuckyOpinionContainer,
  HomeContainer,
  PlayVideo,
  NewsContainer,
  MessageContainer,
  LoginContainer,
  ForgetPassword,
  KPIContainer,
  NewsDetailContainer,
  MessageDetailContainer,
  QSCContainer,
  Detail1Container,
  ChangePasswordOTP,
  RegisterContainer,
  PointContainer,
  MyPointContainer,
  PointHistoryContainer,
  ShiftContainer,
  CreateShiftContainer,
  SplashLogoutContainer,
  SplashLoginContainer,
  SendPointContainer,
  CreateSendPointContainer,
  SkillChartContainer,
  ManualContainer,
  SkillListContainer,
  ListHallSkillsContainer,
  ChallengeContainer,
  PointExchangeContainer,
  PointExchangeDetailContainer,
  ChallengeListContainer,
  ChallengeEvaluationContainer,
  PostHistoryContainer,
  QuestionnaireContainer,
  QuestionnaireTimerContainer,
  ChallengeEvaluationDetailContainer,
  ChallengeEvaluationCommentsContainer,
  ChallengeEvaluationListContainer,
  QuestionnaireDetailContainer,
  QuestionnaireTimerDetailContainer,
  CustomerPointContainer,
  CreateNewContainer,
  SeftAsmOverallContainer,
  SeftAsmCommentContainer,
  SelfAsmApprovedCommentContainer,
  SeftAsmEvaluationContainer,
  SelfAsmEvaluationDetailContainer,
  SelfAsmConfirmationContainer,
  SelfAsmConfirmationDetailContainer,
  MyPageContainer,
  EditInfomationContainer,
  MyPointHistoryContainer,
  KPIDetailContainer,
  QSCDetailContainer,
  PdfView,
} from '../Containers'
import { TopNavCustom, SelfAssessmentTopTab, KPITopTab } from '../Components'
import ScreenName from '@/Navigators/Navigators'
import { SafeAreaView } from 'react-native-safe-area-context'

// @refresh reset

const Drawer = createDrawerNavigator()
const Stack = createNativeStackNavigator()

const NavSkillChart = ({ route }) => {
  const { t } = useTranslation()
  const [user, setUser] = useState({})
  const navs1 =
    user.skill_sheet_id !== null
      ? [
          // {
          //   component: <SkillChartContainer />,
          //   label: t('achievementRate'),
          //   header: 'skillChart',
          // },
          {
            component: <SkillListContainer />,
            label: t('skillList'),
            header: 'skillChart',
          },
          {
            component: <ChallengeContainer />,
            label: t('challenge'),
            header: 'skillChart',
          },
          {
            component: <ChallengeEvaluationCommentsContainer />,
            label: 'フィードバック\n履歴',
            header: 'skillChart',
          },
        ]
      : [
          // {
          //   component: <SkillChartContainer />,
          //   label: t('achievementRate'),
          //   header: 'skillChart',
          // },
        ]

  const navs =
    user.skill_sheet_id !== null
      ? [
          {
            component: <ChallengeEvaluationContainer />,
            label: t('challengeEvaluation'),
            header: 'skillChart',
          },
          {
            component: <ChallengeEvaluationListContainer />,
            label: '承認履歴',
            header: 'skillChart',
          },
          // {
          //   component: <SkillChartContainer />,
          //   label: t('achievementRate'),
          //   header: 'skillChart',
          // },
          {
            component: <SkillListContainer />,
            label: t('skillList'),
            header: 'skillChart',
          },
          {
            component: <ChallengeContainer />,
            label: t('challenge'),
            header: 'skillChart',
          },
          {
            component: <ChallengeEvaluationCommentsContainer />,
            label: 'フィードバック\n履歴',
            header: 'skillChart',
          },
        ]
      : [
          {
            component: <ChallengeEvaluationContainer />,
            label: t('challengeEvaluation'),
            header: 'skillChart',
          },
          {
            component: <ChallengeEvaluationListContainer />,
            label: '承認履歴',
            header: 'skillChart',
          },
          // {
          //   component: <SkillChartContainer />,
          //   label: t('achievementRate'),
          //   header: 'skillChart',
          // },
        ]

  useEffect(() => {
    SkillMapServices.getUser().then(res => {
      if (res.success) {
        setUser(res.data)
      }
    })
  }, [])

  return <TopNavCustom data={navs} data1={navs1} pageIndex={route?.params?.pageIndex} />
}

const SelfAssessmentNav = ({ route }) => (
  <SelfAssessmentTopTab
    pageIndex={route?.params?.pageIndex}
    data1={[
      {
        component: <SeftAsmOverallContainer />,
        label: '評点',
      },
      {
        component: <SeftAsmEvaluationContainer />,
        label: '自己評価申請',
      },
      {
        component: <SeftAsmCommentContainer />,
        label: 'フィードバック\n履歴',
      },
    ]}
    data2={[
      {
        component: <SelfAsmConfirmationContainer />,
        label: '上長評価申請',
      },
      {
        component: <SelfAsmApprovedCommentContainer />,
        label: '承認履歴',
      },
      {
        component: <SeftAsmOverallContainer />,
        label: '評点',
      },
      {
        component: <SeftAsmEvaluationContainer />,
        label: '自己評価申請',
      },
      {
        component: <SeftAsmCommentContainer />,
        label: 'フィードバック\n履歴',
      },
    ]}
    data3={[
      {
        component: <SelfAsmConfirmationContainer />,
        label: '上長評価申請',
      },
      {
        component: <SelfAsmApprovedCommentContainer />,
        label: '承認履歴',
      },
    ]}
  />
)

const KPINav = ({ route }) => {
  const { t } = useTranslation()
  return (
    <KPITopTab
      data={[
        {
          component: <KPIContainer />,
          label: t('KPI'),
          header: 'KPI',
        },
        {
          component: <QSCContainer />,
          label: t('QSC'),
          header: 'QSC',
        },
      ]}
      pageIndex={route?.params?.pageIndex}
    />
  )
}

// let MainNavigator
// @refresh reset
const ApplicationNavigator = () => {
  const { Layout, darkMode, BackgroundColors } = useTheme()

  // on destroy needed to be able to reset when app close in background (Android)
  return (
    <SafeAreaView style={[Layout.fill, BackgroundColors.white]}>
      <StatusBar barStyle={darkMode ? 'light-content' : 'dark-content'} />
      <Stack.Navigator
        initialRouteName="SplashLogin"
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          gestureEnabled: false,
        }}>
        <Stack.Screen
          name="SplashLogout"
          component={SplashLogoutContainer}
          options={{
            animationEnabled: false,
            gestureEnabled: false,
          }}
        />
        <Stack.Screen
          name="Home"
          component={HomeContainer}
          options={{
            animationEnabled: false,
            gestureEnabled: false,
          }}
        />
        <Stack.Screen
          name="Login"
          component={LoginContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="ForgetPassword"
          component={ForgetPassword}
          options={{
            animationEnabled: false,
          }}
        />

        <Stack.Screen
          name="SplashLogin"
          component={SplashLoginContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="ChangePasswordOTP"
          component={ChangePasswordOTP}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="Register"
          component={RegisterContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="Point"
          component={PointContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="MyPoint"
          component={MyPointContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="PointHistory"
          component={PointHistoryContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="Shift"
          component={ShiftContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="CreateShift"
          component={CreateShiftContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="News"
          component={NewsContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="Message"
          component={MessageContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="NewsDetail"
          component={NewsDetailContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="MessageDetail"
          component={MessageDetailContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="SendPoint"
          component={SendPointContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="CreateSendPoint"
          component={CreateSendPointContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="SkillChart"
          component={NavSkillChart}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="Manual"
          component={ManualContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="PlayVideo"
          component={PlayVideo}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="PointExchange"
          component={PointExchangeContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="PointExchangeDetail"
          component={PointExchangeDetailContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="Challenge"
          component={ChallengeContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="ChallengeList"
          component={ChallengeListContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="ChallengeContainer"
          component={ChallengeContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="ChallengeEvaluationCommentsContainer"
          component={ChallengeEvaluationCommentsContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="ChallengeEvaluationListContainer"
          component={ChallengeEvaluationListContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="ListHallSkills"
          component={ListHallSkillsContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="ChallengeEvaluationDetail"
          component={ChallengeEvaluationDetailContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="LuckyOpinion"
          component={LuckyOpinionContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="PostHistory"
          component={PostHistoryContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name={ScreenName.QUESTIONNAIRE}
          component={QuestionnaireContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name={ScreenName.QUESTIONNAIRETIMER}
          component={QuestionnaireTimerContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name={ScreenName.QUESTIONNAIREDETAIL}
          component={QuestionnaireDetailContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name={ScreenName.QUESTIONNAIRETIMERDETAIL}
          component={QuestionnaireTimerDetailContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name={ScreenName.CUSTOMERPOINT}
          component={CustomerPointContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name={ScreenName.CREATE_NEW}
          component={CreateNewContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name={ScreenName.SEFT_ASSESSMENT}
          component={SelfAssessmentNav}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name={ScreenName.SELF_ASSESSMENT_EVALUATION}
          component={SeftAsmEvaluationContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name={ScreenName.SELF_ASSESSMENT_EVALUATION_DETAIL}
          component={SelfAsmEvaluationDetailContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name={ScreenName.KPI}
          component={KPINav}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name={ScreenName.KPI_DETAIL}
          component={KPIDetailContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name={ScreenName.QSC_DETAIL}
          component={QSCDetailContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name={ScreenName.DETAIL1}
          component={Detail1Container}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name={ScreenName.SELF_ASSESSMENT_CONFIRMATION_DETAIL}
          component={SelfAsmConfirmationDetailContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name={ScreenName.MY_PAGE}
          component={MyPageContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name={ScreenName.EDIT_INFO}
          component={EditInfomationContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name={ScreenName.MY_POINT_HISTORY}
          component={MyPointHistoryContainer}
          options={{
            animationEnabled: false,
          }}
        />
        <Stack.Screen
          name="PdfView"
          component={PdfView}
          options={{
            animationEnabled: false,
          }}
        />
      </Stack.Navigator>
    </SafeAreaView>
  )
}

export default function App() {
  const { t } = useTranslation()
  const navigation = useNavigation()
  const { Layout, BackgroundColors, Colors, Images, Gutters, Common, MetricsSizes, Fonts } = useTheme()

  const listButton = [
    {
      iconName: Images.point,
      text: 'valuePoint',
      text1: 'valuePoint1',
    },
    {
      iconName: Images.skillMap,
      text: 'skillMap',
      text1: 'skillMap1',
    },
    {
      iconName: Images.affiliation,
      text: 'KPI・QSC',
      text1: 'KPI・QSC',
    },
    {
      iconName: Images.manual,
      text: 'manual',
      text1: 'manual1',
    },
    {
      iconName: Images.selfAssessment,
      text: 'selfAssessment',
      text1: 'selfAssessment1',
    },
    {
      iconName: Images.exchangePoints,
      text: 'exchangePoints',
      text1: 'exchangePoints1',
    },
    {
      iconName: Images.luckyOpinion,
      text: 'luckyOpinion',
      text1: 'luckyOpinion1',
    },
    {
      iconName: Images.questionnaireTest,
      text: 'questionnaireTest',
      text1: 'questionnaireTest1',
    },
    // {
    //   iconName: Images.shiftManagement,
    //   text: 'shiftManagement',
    //   text1: 'shiftManagement1',
    // },
  ]

  const IconButton = useCallback(
    ({ onPress, iconName, label }) => (
      <TouchableOpacity
        onPress={() => {
          closeDrawer()
          setTimeout(() => {
            onPress()
          }, 50)
        }}>
        <View style={[Layout.row, Gutters.smallTMargin, Layout.rowHCenter]}>
          <AntDesign
            name={iconName}
            color={Colors.blue}
            size={MetricsSizes.large}
            style={[Gutters.smallRMargin, iconName == 'notification' ? Layout.mirror : null]}
          />
          <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold]}>
            {label}
          </Text>
        </View>
      </TouchableOpacity>
    ),
    []
  )

  const navigationHome = useCallback(
    index => {
      closeDrawer()
      setTimeout(() => {
        switch (index) {
          case 0:
            navigation.navigate(ScreenName.POINT)
            break
          case 1:
            navigation.navigate(ScreenName.SKILL_CHART)
            break
          case 2:
            navigation.navigate(ScreenName.KPI)
            break
          case 3:
            navigation.navigate(ScreenName.MANUAL)
            break
          case 4:
            navigation.navigate(ScreenName.SEFT_ASSESSMENT)
            break
          case 5:
            navigation.navigate(ScreenName.POINT_EXCHANGE)
            break
          case 6:
            navigation.navigate(ScreenName.LUCKY_OPINION)
            break
          case 7:
            navigation.navigate(ScreenName.QUESTIONNAIRE)
            break
          case 8:
            navigation.navigate(ScreenName.SHIFT)
            break
        }
      }, 200)
    },
    [navigation]
  )

  const renderDrawer = useCallback(() => {
    return (
      <SafeAreaView style={[Layout.fill, BackgroundColors.white]}>
        <View style={Layout.fill}>
          <View style={BackgroundColors.white}>
            <View style={[Layout.colVCenter, Gutters.smallVPadding]}></View>
          </View>
          <View style={[Common.container, Gutters.smallTMargin]}>
            <TouchableOpacity
              onPress={() => {
                closeDrawer()
              }}>
              <View style={[Layout.row, Gutters.smallTMargin, Layout.rowHCenter]}>
                <FontAwesome name="home" color={Colors.blue} size={MetricsSizes.large} style={Gutters.smallRMargin} />
                <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold]}>
                  {t('home')}
                </Text>
              </View>
            </TouchableOpacity>
            {listButton.map((item, index) => (
              <TouchableOpacity onPress={() => navigationHome(index)} key={index}>
                <View style={[Layout.row, Gutters.smallTMargin]}>
                  <Image source={item.iconName} style={[Common.icon, Gutters.smallRMargin]} />
                  <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold]}>
                    {item.text1 == 'questionnaireTest' ? t('questionnaire') : t(item.text1)}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
            <IconButton
              onPress={() => navigation.navigate(ScreenName.NEWS)}
              iconName="notification"
              label={t('news')}
            />
            <IconButton
              onPress={() => {
                setTimeout(() => {
                  logout()
                }, 300)
              }}
              iconName="logout"
              label={t('logout')}
            />
          </View>
        </View>
      </SafeAreaView>
    )
  }, [listButton, navigationHome, navigation])

  return (
    <Drawer.Navigator drawerContent={renderDrawer} initialRouteName={'Top'}>
      <Drawer.Screen
        name="Top"
        component={ApplicationNavigator}
        options={{
          headerShown: false,
          gestureHandlerProps: { enabled: false },
        }}
      />
    </Drawer.Navigator>
  )
}
