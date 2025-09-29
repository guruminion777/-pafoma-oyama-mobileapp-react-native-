import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { View, FlatList, Text, TouchableOpacity, Dimensions } from 'react-native'
import { useTheme } from '@/Theme'
import Header from './Header'
import { useTranslation } from 'react-i18next'
import { UserServices } from '../Services/UserServices'
import { useNavigation } from '@react-navigation/native'
// import { useSelector } from 'react-redux'
import { SkillMapServices } from '@/Services/SkillMapServices'
import { useDispatch } from 'react-redux'
import GetUnRead from '@/Store/News/GetUnRead'

const { width } = Dimensions.get('window')
const TopNavCustom = ({ data, data1, pageIndex }) => {
  const { Layout, Images, Fonts, Gutters, Common, Colors, BackgroundColors, BorderColors } = useTheme()
  const [indexChoose, setIndexChoose] = useState(pageIndex || 0)
  const { t } = useTranslation()
  const [isRole, setRole] = useState(-1)
  const [isActiveChallenge, setIsActiveChallenge] = useState(false)
  const [isActiveChallengeEvaluation, setIsActiveChallengeEvaluation] = useState(false)
  const [isActiveFeedback, setIsActiveFeedback] = useState(false)
  const navigation = useNavigation()
  const dispatch = useDispatch()

  const childViews = useMemo(() => (isRole === 2 ||  isRole === 3 || isRole === 4 || isRole === 5 ? data : data1), [isRole, data, data1])

  const onTabPress = async (index, label) => {
    setIndexChoose(index)
    if(label == 'フィードバック\n履歴' && isActiveFeedback) {
        setIsActiveFeedback(false)
        dispatch(GetUnRead.action())
    }
  }
  
  const refresh = useCallback(() => {
    Promise.all([
      UserServices.getRole(),
      SkillMapServices.getChallenge(),
      SkillMapServices.getChallengeEvaluation(),
      SkillMapServices.getComments(1),
    ]).then(res => {
      if (res[0].success) {
        const role = res[0].data.role

        // const views = role === 3 || role === 4 || role === 5 ? data : data1
        const views = role === 2 || role === 3 || role === 4 || role === 5 ? data : data1
        if (indexChoose >= views.length) {
          setIndexChoose(views.length - 1)
        }
        setRole(role)
      }
      dispatch(GetUnRead.action())  
      if (res[1].success) {
        console.log('is active challenge : ' + res[1].data.is_active_challenge)
        setIsActiveChallenge(res[1].data.is_active_challenge)
      }
      if (res[2].success) {
        const users = res[2].data.listUser
        const active = users.some(u => u.is_has_challenge_not_approve === 1 && u.is_challenged_on_this_month)
        setIsActiveChallengeEvaluation(active)
      }
      setIsActiveFeedback((res[3].data ?? []).filter(item => item.is_read === 0).length > 0)
    })
  }, [data, data1])

  useEffect(() => { 
    const unsubscribe = navigation.addListener('focus', () => {
      refresh()
    })
    return unsubscribe
  }, [navigation])

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header title={t(data[indexChoose].header)} isShowBack rightIcon iconName={Images.skillMap} />
      <View style={[BorderColors.greyBorderBottom2, Gutters.smallHMargin, Gutters.smallBMargin]}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={childViews}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={Gutters.tinyRMargin}
              onPress={() => {
                onTabPress(index, item.label)
              }}>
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
                {item.label === 'チャレンジ' && isActiveChallenge ? (
                  <View style={[Common.redDot, BackgroundColors.red3]} />
                ) : null}
                {item.label === 'チャレンジ評価' && isActiveChallengeEvaluation ? (
                  <View style={[Common.redDot, BackgroundColors.red3]} />
                ) : null}
                {item.label === 'フィードバック\n履歴' && isActiveFeedback ? (
                  <View style={[Common.redDot, BackgroundColors.yellow]} />
                ) : null}
              </View>
            </TouchableOpacity>
          )}
          keyExtractor={item => item.label}
        />
      </View>
      {isRole != -1 && childViews[indexChoose < childViews.length ? indexChoose : childViews.length - 1].component}
    </View>
  )
}

TopNavCustom.propTypes = {}

TopNavCustom.defaultProps = {}

export default TopNavCustom
