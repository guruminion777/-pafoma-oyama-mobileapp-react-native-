/*
 * キャリアアップ - 上長評価申請
 */
import React, { useState, useEffect } from 'react'
import { View, Text, TouchableOpacity, ActivityIndicator, Alert, FlatList, AppState } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Footer } from '../../Components'
import { useNavigation } from '@react-navigation/native'
import { SelfAssessmentService } from '@/Services/SelfAssessmentService'
import ScreenName from '@/Navigators/Navigators'

const SelfAsmConfirmationContainer = () => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout, Colors, BackgroundColors, BorderColors } = useTheme()
  const navigation = useNavigation()
  const [loading, setLoading] = useState(true)
  const [listStaffAsmData, setListStaffAsmData] = useState([])

  const [appState, setAppState] = useState(AppState.currentState);
  
    useEffect(() => {
      const subscription = AppState.addEventListener('change', nextAppState => {
        console.log('アプリの状態が変わりました:', nextAppState);
        setAppState(nextAppState);
  
        // フォアグラウンドに戻った場合の処理
        if (nextAppState === 'active') {
          console.log('アプリがフォアグラウンドに戻りました!');
          setLoading(true)
          getListAssessment()
        }
      });
  
      // クリーンアップ処理
      return () => {
        subscription.remove();
      };
    }, []);
  
  useEffect(() => {
    getListAssessment()
  }, [])

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setLoading(true)
      getListAssessment()
    })
    return unsubscribe
  }, [navigation])

  const getListAssessment = () => {
    SelfAssessmentService.getListStaffAssessment()
      .then(res => {
        if (res.success) {
          setLoading(false)
          setListStaffAsmData(res.data)
        } else {
          setLoading(false)
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const btnText = assessment => {
    console.log(assessment)
    if (assessment.second_approve_checked) {
      return '二次評価済'
    } else if (assessment.first_approve_checked) {
        if(assessment.second_draft_checked) {
            return '下書き中'
        } else {
            return '一次評価済'
        }
    } else if (assessment.self_approve_checked) {
        if(assessment.first_draft_checked) {
            return '下書き中'
        } else {
            return '自己評価済'
        }
    } else {
      return '自己評価未入力'
    }
  }

  const btnBgColor = item => {
    if (item.can_approve) {
      return BackgroundColors.orange
    } else {
      return BackgroundColors.grey
    }
  }

  const renderItem = ({ item }) => (
    <View
      style={[
        Gutters.regularPadding,
        Layout.row,
        Layout.scrollSpaceBetween,
        Layout.rowHCenter,
        BorderColors.greyBoder2,
        Gutters.smallMargin,
        Common.smallBorderRadius,
      ]}
    >
      <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textBold]}>
        {item?.name}
      </Text>
      <TouchableOpacity
        onPress={() => navigation.navigate(ScreenName.SELF_ASSESSMENT_CONFIRMATION_DETAIL, {
          user_id: item?.id,
          event_id: item?.event_id,
        })}
        disabled={!item?.can_approve}
        style={[Common.button.rounded, BorderColors.greyBoder2, btnBgColor(item)]}
      >
        <Text allowFontScaling={false} style={[Fonts.textTiny, Fonts.textWhite, Fonts.textBold]}>
          {btnText(item)}
        </Text>
      </TouchableOpacity>
    </View>
  )

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <View style={[Common.body, Gutters.smallHPadding]}>
        {loading ? (
          <ActivityIndicator size="large" color={Colors.grey1} />
        ) : listStaffAsmData.length === 0 ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text allowFontScaling={false}>{t('noApprovalRequests')}</Text>
          </View>
        ) : (
          <FlatList
            showsVerticalScrollIndicator={false}
            data={listStaffAsmData}
            // keyExtractor={item => item.id}
            keyExtractor={(_, index) => index.toString()}
            renderItem={renderItem}
            extraData={listStaffAsmData}
          />
        )}
      </View>

      <Footer />
    </View>
  )
}

export default SelfAsmConfirmationContainer
