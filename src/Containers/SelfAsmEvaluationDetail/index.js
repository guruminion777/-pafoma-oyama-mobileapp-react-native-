/*
 * キャリアアップ - 自己評価申請 - 申請フォーム
 */
import React, { useState, useEffect, useRef } from 'react'
import { View, Text, ActivityIndicator, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, Modal, Dimensions, Keyboard, TouchableWithoutFeedback, TextInput } from 'react-native'
import AntDesign from 'react-native-vector-icons/AntDesign'
import { ScrollView } from 'react-native-gesture-handler'
import ScreenName from '@/Navigators/Navigators'

import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { useNavigation } from '@react-navigation/native'
import { TableCustom, Header, BaseModal } from '@/Components'
import { SelfAssessmentService } from '@/Services/SelfAssessmentService'

const { width } = Dimensions.get('window')

const SelfAsmEvaluationDetailContainer = ({ route }) => {
  const { event_id } = route.params
  const { t } = useTranslation()
  const navigation = useNavigation()
  const { Common, Fonts, Gutters, Layout, Colors, BackgroundColors, BorderColors } = useTheme()

  const [loading, setLoading] = useState(true)
  const [showPopUp, setShowPopUp] = useState(false)
  const [tableData, setTableData] = useState([])
  const [evaluations, setEvaluations] = useState([])
  const [asmData, setAsmData] = useState({})
  const [isOpenConfirm, setIsOpenConfirm] = useState(false)
  const [isOpenSuccess, setIsOpenSuccess] = useState(false)
  const [limitPoint, setLimitPoint] = useState(10)
  const [levelDesc, setLevelDesc] = useState([''])
  const [message, setMessage] = useState()
  const [isOpenEvaluatorEnable, setIsOpenEvaluatorEnable] = useState(false)
  const [validMessage, setValidMessage] = useState("")
  const managerMessage = useRef('')
  const [comment, setComment] = useState('')

  useEffect(() => {
    getEvaluationDetail()
  }, [])

  const getEvaluationDetail = async () => {
    const data = {
        flag: 2,
        event_id: event_id,
      }
    await SelfAssessmentService.getStaffAssessmentEvaluationDetailEvent(data)
      .then(res => {
        if (res.success) {
          const evaluationsData = []
          for (let i = 0; i < res.data?.items.length; i++) {
            const dataItem = res.data?.items[i]
            for (let j = 0; j < dataItem.children.length; j++) {
              const evaluationItemData = {
                id: dataItem.children[j].id,
                ev_id: dataItem.children[j].evaluation.id,
                score: dataItem.children[j].evaluation.self_draft_score,
              }
              evaluationsData.push(evaluationItemData)
            }
          }

          const _tableData = res.data.items.map(datum => {
            return {
              children: datum.children.reduce((memo, item) => {
                if (!memo[item.mediumName]) {
                  memo[item.mediumName] = []
                }

                memo[item.mediumName].push(item)

                return memo
              }, {}),
              name: datum.name,
            }
          })
          setTableData(_tableData)
          setEvaluations(evaluationsData)
          setAsmData(res.data)
          setLimitPoint(res.data.behavior_level_max)
          setLevelDesc(res.data.behavior_level_desc)
          setIsOpenEvaluatorEnable(res.data.is_evaluator_enable)
          managerMessage.current = res.data.self_draft_comment ? res.data.self_draft_comment : ''
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
      setLoading(false)
  }

  const checkfordraft = async () => {
    if (managerMessage.current.trim() === '') {
      setValidMessage("自己評価コメントを入力してください")
    } else {
      setValidMessage("")
      setShowPopUp(false)
      draft()
    }
  }

  const checkforsubmit = async () => {
    if (managerMessage.current.trim() === '') {
      setValidMessage("自己評価コメントを入力してください")
    } else {
      setValidMessage("")
      setShowPopUp(false)
      setIsOpenConfirm(true)
    }
  }

  const draft = async () => {
    for (let i = 0; i < evaluations.length; i++) {
      if (!evaluations[i].score) {
        evaluations[i].score = 1
      }
    }

    const data = {
      submitData: { evaluations, comment: managerMessage.current },
      event_id: event_id,
    }
    await SelfAssessmentService.submitSelfEvaluationDraft(data)
      .then(res => {
        if (res.success) {
          setIsOpenSuccess(true)
          setMessage(res.message)
        } else {
          setIsOpenSuccess(true)
          setMessage(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const submit = async () => {
    for (let i = 0; i < evaluations.length; i++) {
      if (!evaluations[i].score) {
        evaluations[i].score = 1
      }
    }

    const data = {
      submitData: { evaluations, comment: managerMessage.current },
      event_id: event_id,
    }
    await SelfAssessmentService.submitSelfEvaluation(data)
      .then(res => {
        if (res.success) {
          setIsOpenSuccess(true)
          setMessage(res.message)
        } else {
          setIsOpenSuccess(true)
          setMessage(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const PopUp = () => (
    <Modal visible={showPopUp} transparent={true} animationType={'slide'}>
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={[Layout.fill, Layout.center]}>
          <View style={[Layout.fullSize, Layout.positionAbsolute, BackgroundColors.text, { opacity: 0.5 }]} />
          <View
            style={[{ width: width * 0.9 }, BackgroundColors.white, BorderColors.blueBoder2, Common.smallBorderRadius]}>
            <View
              style={[
                BackgroundColors.blue,
                Layout.row,
                Gutters.smallVPadding,
                {
                  borderRadius: 5,
                  alignItems: 'center',
                  justifyContent: 'center',
                },
              ]}>
              <View />
              <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold, Fonts.textWhite]}>
              自己評価コメント
              </Text>
              <TouchableOpacity
                style={{ position: 'absolute', right: 10, padding: 5 }}
                onPress={() => setShowPopUp(false)}>
                <AntDesign name="close" size={24} color={Colors.white} />
              </TouchableOpacity>
            </View>

            <View style={[Gutters.regularTMargin, Gutters.smallHPadding]}>
              <Text allowFontScaling={false} style={(Fonts.textsmall, { marginTop: 20, marginBottom: 10 })}>
                コメント（必須）
              </Text>
              <TextInput
                allowFontScaling={false}
                style={[Common.textInputMulti]}
                onChange={e => {
                  managerMessage.current = e.nativeEvent.text
                }}
                multiline={true}
                numberOfLines={4}
                placeholder='今回の振り返りと、次回への取り組みや目標を記入してください。'
                defaultValue={managerMessage.current}
              />
              <Text allowFontScaling={true} style={[Fonts.textsmall, { marginTop: 5, marginLeft: 5, marginBottom: 10, color: Colors.red3 }]}>
                {validMessage}
              </Text>              
            </View>
            <TouchableOpacity
              onPress={() => {
                checkfordraft()
              }}
              >
              <View style={[Common.button.outline, Gutters.smallHMargin]}>
                <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBlue]}>
                  {t('draft')}
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                checkforsubmit()
              }}
              >
              <View style={[Common.button.base, Gutters.smallMargin]}>
                <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textWhite]}>
                  {t('apply')}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  )

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <KeyboardAvoidingView
        enabled={true}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={Layout.fill}
        keyboardVerticalOffset={-40}>
        <Header isShowBack title={t('selfAsm')} />

        {loading ? (
          <ActivityIndicator size="large" color={Colors.grey1} />
        ) : asmData.self_approved_at ? (
          <View style={[Layout.fill, Layout.center]}>
            <Text allowFontScaling={false}>{t('iHaveAlreadySubmitted')}</Text>
          </View>
        ) : (
          <ScrollView>
            <View style={[Layout.fill, Gutters.smallHPadding, { marginBottom: 60 }]}>
              <TableCustom
                numberOfColumns={3}
                renderData={tableData}
                evaluateData={evaluations}
                onSetScore={setEvaluations}
                limitPoint={limitPoint}
                levelDesc={levelDesc}
              />
            </View>
          </ScrollView>
        )}

        {!loading && !asmData.self_approved_at && (
          <TouchableOpacity
            style={[Layout.fullWidth, Layout.positionAbsolute, { bottom: 5 }]}
            onPress={() => {
              setShowPopUp(true)
            }}>
            <View style={[Common.button.base, Gutters.smallMargin]}>
              <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textWhite]}>
                {t('draftOrSend')}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        <BaseModal
          isOpen={isOpenConfirm}
          message={t('areYouSureApply')}
          onSave={() => {
            setIsOpenConfirm(false)
            submit()
          }}
          onCancel={() => {
            setIsOpenConfirm(false)
          }}
        />
        <BaseModal
          isNotification
          isOpen={isOpenSuccess}
          message={message}
          onSave={() => {
            setIsOpenSuccess(false)
            navigation.navigate(ScreenName.SEFT_ASSESSMENT, { pageIndex: 2 })
          }}
        />
        <BaseModal
          isOpen={isOpenEvaluatorEnable}
          message={t('invalidEvaluator')}
          onSave={() => {
            setIsOpenEvaluatorEnable(false)
          }}
        />
      </KeyboardAvoidingView>
      <PopUp />
    </View>
  )
}

export default SelfAsmEvaluationDetailContainer
