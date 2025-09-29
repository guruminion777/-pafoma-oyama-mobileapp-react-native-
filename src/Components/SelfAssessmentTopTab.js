import React, { useState, useEffect, useMemo } from 'react'
import { View, FlatList, Text, TouchableOpacity, Dimensions } from 'react-native'
import { useTheme } from '@/Theme'
import Header from './Header'
import { useTranslation } from 'react-i18next'
import { SelfAssessmentService } from '../Services/SelfAssessmentService'
import { UserServices } from '../Services/UserServices'
import { useNavigation } from '@react-navigation/native'
import { useDispatch } from 'react-redux'
import GetUnRead from '@/Store/News/GetUnRead'

const { width } = Dimensions.get('window')

const SelfAssessmentTopTab = ({ data1, data2, data3, pageIndex }) => {
  const { Layout, Images, Fonts, Gutters, Common, Colors, BackgroundColors, BorderColors } = useTheme()

  const { t } = useTranslation()
  const navigation = useNavigation()

  const [indexChoose, setIndexChoose] = useState(pageIndex || 0)
  const [role, setRole] = useState(-1)
  const [isSelfAsm, setIsSelfAsm] = useState(false)
  const [haveStaffAsm, setHaveStaffAsm] = useState(false)
  const [haveStaffCmt, setHavStaffCmt] = useState(false)
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    getInitInfo()
  }, [])

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getInitInfo()
    })
    return unsubscribe
  }, [navigation])

  const onTabPress = async (index, label) => {
    setIndexChoose(index)
    if(label == 'フィードバック\n履歴' && haveStaffCmt) {
        setHavStaffCmt(false)
        dispatch(GetUnRead.action())
    }
  }

  const getInitInfo = async () => {
    setLoading(true)
    setIsSelfAsm(false)
    setHaveStaffAsm(false)
    setHavStaffCmt(false)
    await UserServices.getRole().then(res => {
      if (res.success) {
        const userRole = res.data?.role
        let views = []
        if (userRole === 2 || userRole === 3 || userRole === 4 || userRole === 5) {
          views = data2
        } else {
          views = data1
        }
        if (indexChoose >= views.length) {
          setIndexChoose(views.length - 1)
        }
        setRole(userRole)

        SelfAssessmentService.getStaffAssessmentComment(1).then(res => {
          if (res.success) {
            setHavStaffCmt(
            //   [1, 2].includes(userRole)
            //     ? res.data.is_read === 0 && res.data.first_approved_at && res.data.second_approved_at
            //     : [3, 4, 5, 6].includes(userRole)
            //     ? res.data.is_read === 0 && res.data.first_approved_at
            //     : false
            res.data.is_read === 0 ? true : false
            )
          } else {
          }
        })
      } else {
      }
    })

    await SelfAssessmentService.getStaffAssessmentEvaluationDetail().then(res => {
      if (res.success) {
        dispatch(GetUnRead.action())
        setIsSelfAsm(res.data?.is_self_asm)
      } else {
      }
    })

    await SelfAssessmentService.getListStaffAssessment().then(res => {
      if (res.success) {
        dispatch(GetUnRead.action())
        let canApprove = false
        for (let i = 0; i < res.data.length; i++) {
          if (res.data[i].can_approve) {
            canApprove = true
          }
        }

        setHaveStaffAsm(canApprove)
      } else {
      }
    })

    setLoading(false)
  }

  const selectDataRender = useMemo(() => {
    if (role === 2 || role === 3 || role === 4 || role === 5) {
      return data2
    } else {
      return data1
    }
  }, [data3, data2, data1, role])

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header title={t('selfAssessment1')} isShowBack rightIcon iconName={Images.selfAssessment} />
      <View style={[BorderColors.greyBorderBottom2, Gutters.smallHMargin, Gutters.smallBMargin]}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={selectDataRender}
          keyExtractor={item => item.label}
          renderItem={({ item, index }) => (
            <TouchableOpacity style={Gutters.tinyRMargin} onPress={() => onTabPress(index, item.label)}>
              <View
                style={[
                  BorderColors.greyBoder2,
                  Common.navCustom,
                  Gutters.smallTMargin,
                  {
                    top: 1.5,
                    backgroundColor: indexChoose === index ? Colors.grey : Colors.transparent,
                    width: width * 0.25,
                    height: 40,
                  },
                  Layout.center,
                ]}>
                <Text
                  allowFontScaling={false}
                  style={[Fonts.textTiny, Fonts.textCenter, indexChoose === index ? Fonts.textWhite : null]}>
                  {item.label}
                </Text>
                {!loading && item.label === '自己評価申請' && isSelfAsm ? (
                  <View style={[Common.redDot, BackgroundColors.red3]} />
                ) : null}
                {!loading && item.label === '上長評価申請' && haveStaffAsm ? (
                  <View style={[Common.redDot, BackgroundColors.red3]} />
                ) : null}
                {!loading && item.label === 'フィードバック\n履歴' && haveStaffCmt ? (
                  <View style={[Common.redDot, BackgroundColors.red3]} />
                ) : null}
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
      {role != -1 &&
        selectDataRender[indexChoose < selectDataRender.length ? indexChoose : selectDataRender.length].component}
    </View>
  )
}

SelfAssessmentTopTab.propTypes = {}

SelfAssessmentTopTab.defaultProps = {}

export default SelfAssessmentTopTab
