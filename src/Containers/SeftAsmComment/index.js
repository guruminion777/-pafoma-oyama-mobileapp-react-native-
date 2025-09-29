/*
 * キャリアアップ フィードバック履歴
 */
import React, { useState, useEffect } from 'react'
import { View, Text, Alert, ActivityIndicator, ScrollView, AppState } from 'react-native'
import moment from 'moment'
import { Footer } from '@/Components'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { SelfAssessmentService } from '@/Services/SelfAssessmentService'

const SeftAsmCommentContainer = () => {
  const { t } = useTranslation()
  const { Fonts, Gutters, Layout, Colors, BackgroundColors, BorderColors } = useTheme()

  const [loading, setLoading] = useState(true)
  const [comment, setComment] = useState({})
  const [errorMessage, setErrorMessage] = useState('')

  const [appState, setAppState] = useState(AppState.currentState);
  
  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      console.log('アプリの状態が変わりました:', nextAppState);
      setAppState(nextAppState);

      // フォアグラウンドに戻った場合の処理
      if (nextAppState === 'active') {
        console.log('アプリがフォアグラウンドに戻りました!');
        setLoading(true)
        getStaffEvaluation()
      }
    });

    // クリーンアップ処理
    return () => {
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    getStaffEvaluation()
  }, [])

  const getStaffEvaluation = async () => {
    await SelfAssessmentService.getStaffAssessmentComment(0)
      .then(res => {
        if (res.success) {
          setComment(res.data)
        } else {
          setErrorMessage(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
    setLoading(false)
  }

  const formatDate = dateStr => {
    if (!dateStr) {
      return ''
    }

    return moment(dateStr).format('YYYY-MM-DD HH:mm')
  }

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <View style={[Layout.fill, BackgroundColors.white]}>
        {loading ? (
          <ActivityIndicator size="large" color={Colors.grey1} />
        ) : errorMessage ? (
          <View style={[Layout.fill, Layout.center]}>
            <Text allowFontScaling={false}>{errorMessage}</Text>
          </View>
        ) : !comment.second_approved_at && !comment.first_approved_at ? (
          <View style={[Layout.fill, Layout.center]}>
            <Text allowFontScaling={false}>{t('noRatingComments')}</Text>
          </View>
        ) : (
          <ScrollView style={Gutters.regularHPadding}>
            {comment.first_approved_at && (
              <View
                style={[BorderColors.greyBoder2, Gutters.regularVMargin, Gutters.regularPadding, { minHeight: 120 }]}
              >
                {comment.event_title !== '' ?
                <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.tinyVMargin]}>
                  { comment.event_title }
                </Text> : null}
                <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.tinyVMargin]}>
                  一次評価承認日時: {formatDate(comment.first_approved_at)}
                </Text>
                <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.tinyVMargin]}>
                  {t('acknowledged')}
                  {comment.first_approver_name}
                </Text>
                {!!comment.first_approver_comment && (
                  <Text allowFontScaling={false} style={[Fonts.textSmall]}>
                    {t('comment')} {comment.first_approver_comment}
                  </Text>
                )}
              </View>
            )}
            {comment.second_approved_at && (
              <View style={[BorderColors.greyBoder2, Gutters.regularVMargin, Gutters.regularPadding]}>
                {comment.event_title !== '' ?
                <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.tinyVMargin]}>
                  { comment.event_title }
                </Text> : null}
                <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.tinyVMargin]}>
                  二次評価承認日時: {formatDate(comment.second_approved_at)}
                </Text>
                <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.tinyVMargin]}>
                  {t('acknowledged')}
                  {comment.second_approver_name}
                </Text>
                {!!comment.second_approver_comment && (
                  <Text allowFontScaling={false} style={[Fonts.textSmall]}>
                    {t('comment')} {comment.second_approver_comment}
                  </Text>
                )}
              </View>
            )}
          </ScrollView>
        )}
      </View>
      <Footer />
    </View>
  )
}

export default SeftAsmCommentContainer
