/*
 * スキルマップ - チャレンジ評価
 */
import React, { useState, useEffect, useCallback } from 'react'
import { View, Text, TouchableOpacity, ActivityIndicator, AppState } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Footer, BaseModal } from '../../Components'
import { FlatList } from 'react-native-gesture-handler'
import { useNavigation } from '@react-navigation/native'
import ScreenName from '@/Navigators/Navigators'
import { SkillMapServices } from '../../Services/SkillMapServices'
import Styles from '../../Theme/container/Challenge'
import { useDispatch } from 'react-redux'
import DecRSkillMap from '@/Store/SkillMap/DecRSkillMap'

const ChallengeEvaluationContainer = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { Common, Fonts, Gutters, Layout, Images, Colors, BackgroundColors, BorderColors } = useTheme()
  const styles = Styles(Common, Fonts, Gutters, Layout, Images, Colors, BackgroundColors, BorderColors)
  const navigation = useNavigation()
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState([])
  const [messageError, setMessageError] = useState()
  const [isOpenMoDal, setIsOpenMoDal] = useState(false)

  const [appState, setAppState] = useState(AppState.currentState);
  
  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      console.log('アプリの状態が変わりました:', nextAppState);
      setAppState(nextAppState);

      // フォアグラウンドに戻った場合の処理
      if (nextAppState === 'active') {
        console.log('アプリがフォアグラウンドに戻りました!');
        setLoading(true)
        dispatch(DecRSkillMap.action())
        getList()
      }
    });

    // クリーンアップ処理
    return () => {
      subscription.remove();
    };
  }, []);
  
  useEffect(() => {
    dispatch(DecRSkillMap.action())
    getList()
  }, [])

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getList()
    })
    return unsubscribe
  }, [navigation])

  const getBtnBgColor = item => {
    if (item.approved) {
      return BackgroundColors.red1
    } else if (item.challenged) {
      return BackgroundColors.orange
    } else {
      return BackgroundColors.grey
    }
  }

  const getList = useCallback(async () => {
    let dataFetch = []
    await SkillMapServices.getChallengeEvaluation()
      .then(res => {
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

          setData(dataFetch)
          setLoading(false)
        } else {
          // setMessageError(res.message)
          // setIsOpenMoDal(true)
        }
      })
      .catch(error => {
        setMessageError(error.message)
        setIsOpenMoDal(true)
      })
  }, [])

  const renderItem = useCallback(
    ({ item }) =>
      item.name != null && (
        <View style={styles.renderItem}>
          <View style={[Layout.halfWidth]}>
            <Text allowFontScaling={false} numberOfLines={1} style={[Fonts.textRegular, Fonts.textBold]}>
              {item.name}
            </Text>
          </View>          
          <TouchableOpacity
            onPress={() => navigation.navigate(ScreenName.CHALLENGE_EVALUATION_DETAIL, item.id)}
            disabled={item.approved}
            style={[styles.btnItem, getBtnBgColor(item)]}>
            <Text allowFontScaling={false} style={[Fonts.textTiny, Fonts.textWhite, Fonts.textBold]}>
              {t('challengeEvaluation')}
            </Text>
          </TouchableOpacity>
        </View>
      ),
    []
  )

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <View style={[Common.body, Gutters.smallHPadding]}>
        {loading ? (
          <ActivityIndicator size="large" color={Colors.grey1} />
        ) : data.length === 0 ? (
          <Text>評価対象のユーザが存在しません。</Text>
        ) : (
          <FlatList
            showsVerticalScrollIndicator={false}
            data={data}
            keyExtractor={(_, index) => index.toString()}
            renderItem={renderItem}
          />
        )}
      </View>

      <Footer />
      <BaseModal
        isNotification
        isOpen={isOpenMoDal}
        message={messageError}
        onSave={() => {
          setIsOpenMoDal(false)
        }}
        // onCancel={() => {
        //   setIsOpenConfirm(false)
        // }}
      />
    </View>
  )
}

export default ChallengeEvaluationContainer
