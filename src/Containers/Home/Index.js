import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react'
import { useDispatch } from 'react-redux'
import { View, Text, BackHandler, Alert, ScrollView, useWindowDimensions } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, ButtonTOP, RadioModal, Footer, ModalLoading } from '@/Components'
import { useNavigation } from '@react-navigation/native'
import ScreenName from '@/Navigators/Navigators'
import GetUnRead from '@/Store/News/GetUnRead'
import { UserServices } from '@/Services/UserServices'
import { PointServices } from '@/Services/PointServices'
import { CountUp } from 'use-count-up'
import moment from 'moment'
import 'moment/locale/ja'
import { useFcmServices } from '@/Services/FcmServices'
import { SkillMapServices } from '../../Services/SkillMapServices'
import { SelfAssessmentService } from '../../Services/SelfAssessmentService'
import { SurveyServices } from '@/Services/SurveyServices'
import { ManualServices } from '@/Services/ManualServices'
import { ShiftServices } from '@/Services/ShiftServices'
import { OpinionServices } from '@/Services/OpinionServices'
moment.locale('ja')

const HomeContainer = () => {
  const { t } = useTranslation()
  const navigation = useNavigation()
  const dispatch = useDispatch()
  const windowSize = useWindowDimensions()

  const { Fonts, Gutters, BackgroundColors, Layout, Colors, Images } = useTheme()

  const [reLoading, setReLoading] = useState(false)
  const [dataPoint, setDataPoint] = useState(0)

  const [role, setRole] = useState(0)
  const [comments, setComments] = useState([])
  const [listStaffAsmData, setListStaffAsmData] = useState([])
  const [staffAssCmts, setStaffAssCmts] = useState({})
  const [evolutionList, setEvolutionList] = useState([])
  const [surveys, setSurvey] = useState([])
  const [testSurveys, setTestSurvey] = useState([])
  const [timerSurveys, setTimerSurvey] = useState([])
  const [manuals, setManuals] = useState([])
  const [myPointReceived, setMyPointReceived] = useState([])
  const [isSelfAsm, setIsSelfAsm] = useState(false)
  const [isActiveChallenge, setIsActiveChallenge] = useState(false)
  const [isActiveChallengeEvaluation, setIsActiveChallengeEvaluation] = useState(false)
  const [isActiveFeedback, setIsActiveFeedback] = useState(false)
  const [isKpiChecked, setIsKpiChecked] = useState(false)
  const [isQscChecked, setIsQscChecked] = useState(false)
  const [isLuckyOpinons, setIsLuckyOpinions] = useState(false)

  useFcmServices(navigation, () => {
    SkillMapServices.getChallengeEvaluation().then(res => {
      let dataFetch = []
      if (res.success) {
        for (let i = 0; i < res.data.listUser.length; i++) {
          let element = res.data?.listUser[i]
          if (element.staff_info != null) {
            let item = {
              id: element.id,
              name: element?.staff_info?.lname + ' ' + element?.staff_info?.fname,
              approved: element?.is_has_challenge_not_approve === 0,
              challenged: element?.is_challenged_on_this_month,
            }

            if (!item.approved && item.challenged) {
              dataFetch.push(item)
            }
          }
        }
        setEvolutionList(dataFetch)
      }
    })
    SkillMapServices.getComments(1).then(res => {
      setComments(res.data || [])
    })
    SelfAssessmentService.getListStaffAssessment().then(res => {
      setListStaffAsmData(res.data)
    })
    SelfAssessmentService.getStaffAssessmentComment(1).then(res => {
      setStaffAssCmts(res.data || {})
    })
    ManualServices.getManual().then(res => {
        setManuals(res.data.manuals || [])
    })
    PointServices.getMyPointReceived().then(res => {
        setMyPointReceived(res?.data[0]);
    })
    SelfAssessmentService.getStaffAssessmentEvaluationDetail().then(res => {
        if (res.success) {
            setIsSelfAsm(res.data?.is_self_asm)
        }
    })
    SkillMapServices.getChallenge().then(res => {
        setIsActiveChallenge(res.data.is_active_challenge)
    })
    SkillMapServices.getChallengeEvaluation().then(res => {
        const users = res.data.listUser
        const active = users.some(u => u.is_has_challenge_not_approve === 1 && u.is_challenged_on_this_month)
        setIsActiveChallengeEvaluation(active)
    })
    SkillMapServices.getComments(1).then(res => {
        setIsActiveFeedback((res.data ?? []).filter(item => item.is_read === 0).length > 0)
    })

    Promise.all([
      SurveyServices.getListSurvey(), 
      SurveyServices.getListTestSurvey(), 
      SurveyServices.getListTimerSurvey(),
      ShiftServices.getKpiRead(),
      ShiftServices.getQscRead(),
      OpinionServices.getRead(),
    ])
      .then(res => {
        setSurvey(res[0].data)
        setTestSurvey(res[1].data)
        setTimerSurvey(res[2].data ?? [])
        setIsKpiChecked(res[3].data.unread)
        setIsQscChecked(res[4].data.unread)
        setIsLuckyOpinions(res[5].data.unread)
      })
      .catch(error => {
        Alert.alert(error.message)
      })
    })

    const hasUnreadComments = useMemo(() => comments.filter(item => item.is_read === 0).length > 0, [comments])
    const hasUnreadStaffAsm = useMemo(
        () => listStaffAsmData.filter(item => item.can_approve).length > 0,
        [listStaffAsmData]
    )
    const hasUnreadStaffAsmComment = useMemo(() => {
        // if ([1, 2].includes(role)) {
        // return staffAssCmts?.is_read == 0 && staffAssCmts?.first_approved_at && staffAssCmts?.second_approved_at
        // } else if ([3, 4, 5, 6].includes(role)) {
        // return staffAssCmts?.is_read == 0 && staffAssCmts?.first_approved_at
        // }
        // return false
        if(staffAssCmts?.is_read === 0) {
            return true
        } else {
            return false
        }
    }, [staffAssCmts, role])
    const surveyBadge = useMemo(() => (surveys || []).filter(item => item.status !== 1).length > 0, [surveys])
    const testSurveyBadge = useMemo(() => (testSurveys || []).filter(item => item.status !== 1).length > 0, [testSurveys])
    const manualBadge = useMemo(() => (manuals || []).filter(item => item.status !== 1).length > 0, [manuals])
    const myPointReceivedBadge = useMemo(() => (myPointReceived || []).filter(item => item.is_read !== 1).length > 0, [myPointReceived])

    useEffect(() => {
        dispatch(GetUnRead.action())
        const unsubscribe = navigation.addListener('focus', () => {
        try {
            setReLoading(true)
            Promise.all([
            PointServices.getPoint(),
            UserServices.getRole(),
            SkillMapServices.getComments(1),
            SelfAssessmentService.getListStaffAssessment(),
            SelfAssessmentService.getStaffAssessmentComment(1),
            SkillMapServices.getChallengeEvaluation(),
            SurveyServices.getListSurvey(),
            SurveyServices.getListTestSurvey(),
            SurveyServices.getListTimerSurvey(),
            ManualServices.getManual(null),
            PointServices.getMyPointReceived(),
            SelfAssessmentService.getStaffAssessmentEvaluationDetail(),
            SkillMapServices.getChallenge(),
            SkillMapServices.getChallengeEvaluation(),
            SkillMapServices.getComments(1),
            ShiftServices.getKpiRead(),            
            ShiftServices.getQscRead(),
            OpinionServices.getRead(),
            ])
            .then(res => {
                setDataPoint(res[0].data?.staff_info?.my_point)
                setRole(res[1].data?.role)
                setComments(res[2].data || [])
                setListStaffAsmData(res[3].data || [])
                setStaffAssCmts(res[4].data || {})

                let dataFetch = []
                if (res[5].success) {
                for (let i = 0; i < res[5].data.listUser.length; i++) {
                    let element = res[5].data?.listUser[i]
                    if (element.staff_info != null) {
                    let item = {
                        id: element.id,
                        name: element?.staff_info?.lname + ' ' + element?.staff_info?.fname,
                        approved: element?.is_has_challenge_not_approve === 0,
                        challenged: element?.is_challenged_on_this_month,
                    }

                    if (!item.approved && item.challenged) {
                        dataFetch.push(item)
                    }
                    }
                }
                setEvolutionList(dataFetch)
                }

                setSurvey(res[6].data)
                setTestSurvey(res[7].data)
                setTimerSurvey(res[8].data ?? [])
                setManuals(res[9].data.manuals)
                setMyPointReceived(res[10].data[0])
                setIsSelfAsm(res[11].data?.is_self_asm)
                setIsActiveChallenge(res[12].data.is_active_challenge)
                const users = res[13].data.listUser
                const active = users.some(u => u.is_has_challenge_not_approve === 1 && u.is_challenged_on_this_month)
                setIsActiveChallengeEvaluation(active)
                setIsActiveFeedback((res[14].data ?? []).filter(item => item.is_read === 0).length > 0)
                setIsKpiChecked(res[15].data?.unread)
                setIsQscChecked(res[16].data?.unread)
                setIsLuckyOpinions(res[17].data?.unread)
            })
            .catch(e => console.log(e))
            .finally(() => setReLoading(false))
        } catch (error) {
            Alert.alert(error.message)
            setReLoading(false)
        }
        })
        return unsubscribe
    }, [dispatch, navigation])

    useEffect(() => {
        const unsubscribe = navigation.addListener('blur', () => {
        navigation.closeDrawer()
        })
        return unsubscribe
    }, [navigation])

    useEffect(() => {
        const onBackPress = () => {
        if (navigation.isFocused()) {
            BackHandler.exitApp()
            return true
        }
        return false
        }

        const backHandler = BackHandler.addEventListener('hardwareBackPress', onBackPress)
        return () => backHandler.remove()
    }, [navigation])

    const navigationHome = useCallback(
        index => {
        navigation.closeDrawer()
        setTimeout(() => {
            switch (index) {
            case 0:
                navigation.navigate(ScreenName.POINT)
                break
            case 1:
                navigation.navigate(ScreenName.SKILL_CHART, { pageIndex: 2 })
                break
            case 2:
                navigation.navigate(ScreenName.KPI)
                break
            case 3:
                navigation.navigate(ScreenName.MANUAL)
                break
            case 4:
                navigation.navigate(ScreenName.SEFT_ASSESSMENT, { pageIndex: 2 })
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

    const renderButton = useCallback(
        (indexFr, indexTo) => {
        const temp = []
        for (let index = indexFr; index < indexTo; index++) {
            const element = listButton[index]

            if (element === undefined) {
            continue
            }

            temp.push(
            <ButtonTOP
                key={index}
                buttonTop={element}
                badge={
                (element.text === 'valuePoint' && myPointReceivedBadge) ||
                (element.text === 'skillMap' && isActiveChallenge) ||
                (element.text === 'skillMap' && isActiveChallengeEvaluation) ||
                (element.text === 'skillMap' && isActiveFeedback) ||
                (element.text === 'selfAssessment' && isSelfAsm) ||
                (element.text === 'selfAssessment' && hasUnreadStaffAsm) ||
                (element.text === 'selfAssessment' && hasUnreadStaffAsmComment) ||
                (element.text === 'questionnaireTest' && (surveyBadge || testSurveyBadge || timerSurveys.length > 0)) ||
                (element.text === 'manual' && manualBadge) || 
                (element.text === 'KPI・QSC' && (isKpiChecked || isQscChecked)) ||
                (element.text === 'luckyOpinion' && isLuckyOpinons)
                }
                onPress={() => {
                    navigationHome(index)
                }}
            />
            )
        }
        return temp
        },
        [navigationHome, listButton, hasUnreadComments, hasUnreadStaffAsm, hasUnreadStaffAsmComment]
    )

    return (
        <View style={[Layout.fill, BackgroundColors.white]}>
        <View style={[Layout.fill, BackgroundColors.white]}>
            <Header
            isShowNav
            iconHome={Images.logoPafoma}
            rightIcon
            onPressNav={() => {
                navigation.openDrawer()
            }}
            />
            {reLoading ? null : (
            <ScrollView style={[Layout.fill]} showsVerticalScrollIndicator={false}>
                <View style={[Layout.row, Gutters.largeBMargin, Gutters.largeTMargin, Layout.center]}>
                <Text
                    style={[
                    Fonts.titleSmall,
                    Fonts.textYellow,
                    {
                        maxWidth: windowSize.width * 0.4,
                    },
                    ]}
                    allowFontScaling
                    minimumFontScale={0.3}
                    adjustsFontSizeToFit
                    numberOfLines={1}>
                    {t('myPoint')}
                </Text>
                <View style={{ width: 20 }} />
                <View style={[Layout.row, { alignItems: 'flex-end' }]}>
                    <Text
                    style={[
                        Fonts.titleSmall,
                        Fonts.textYellow,
                        {
                        maxWidth: windowSize.width * 0.4,
                        },
                    ]}
                    allowFontScaling
                    minimumFontScale={0.3}
                    adjustsFontSizeToFit
                    numberOfLines={1}>
                    <CountUp isCounting end={dataPoint ?? 0} duration={1} />
                    </Text>
                    <Text
                    style={[
                        Fonts.textRegular,
                        Fonts.textYellow,
                        Fonts.textBold,
                        Layout.positionAbsolute,
                        { bottom: 3, right: -15 },
                    ]}>
                    P
                    </Text>
                </View>
                </View>
                <View style={{ height: 10 }} />
                <View style={[Layout.fill, Layout.center, Layout.row, Layout.alignItemsStart]}>{renderButton(0, 3)}</View>
                <View style={[Layout.fill, Layout.center, Layout.row, Layout.alignItemsStart, Gutters.regularTMargin]}>
                {renderButton(3, 6)}
                </View>
                <View style={[Layout.fill, Layout.center, Layout.row, Layout.alignItemsStart, Gutters.regularTMargin]}>
                {renderButton(6, 9)}
                </View>
            </ScrollView>
            )}
            <RadioModal />
        </View>
        <ModalLoading modalVisible={reLoading} />
        <Footer choice={2} />
        </View>
    )
}

export default HomeContainer
