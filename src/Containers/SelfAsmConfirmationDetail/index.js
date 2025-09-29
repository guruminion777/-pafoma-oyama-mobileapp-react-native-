import React, { useState, useEffect, useRef } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Dimensions,
  TextInput,
  ActivityIndicator,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
} from 'react-native'
import AntDesign from 'react-native-vector-icons/AntDesign'

import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { DetailMember, Header, TableCustom, BaseModal } from '@/Components'
import { ScrollView } from 'react-native-gesture-handler'
import { useNavigation } from '@react-navigation/native'
import { SelfAssessmentService } from '@/Services/SelfAssessmentService'
import { UserServices } from '@/Services/UserServices'

const { width } = Dimensions.get('window')

const SelfAsmConfirmationDetailContainer = ({ route }) => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout, Colors, BackgroundColors, BorderColors } = useTheme()
  const userId = route.params.user_id
  const eventId = route.params.event_id
  const navigation = useNavigation()

  const [loading, setLoading] = useState(true)
  const [showPopUp, setShowPopUp] = useState(false)
  const [asmData, setAsmData] = useState({})
  const [tableData, setTableData] = useState([])
  const [managerId, setManagerId] = useState(0)
  const [evaluations, setEvaluations] = useState([])
  const [isOpenConfirm, setIsOpenConfirm] = useState(false)
  const [isOpenSuccess, setIsOpenSuccess] = useState(false)
  const [isOpenDraftSuccess, setIsOpenDraftSuccess] = useState(false)
  const [limitPoint, setLimitPoint] = useState(10)
  const [levelDesc, setLevelDesc] = useState('')
  const managerMessage = useRef('')
  const [validMessage, setValidMessage] = useState("")
  const [isFirst, setIsFirst] = useState(true)
  const completeMessage = () => {
    const prefix = managerId === asmData?.behavior?.first_approver_id ? '一次' : '二次'
    return `${prefix}評価が完了しました`
  }

  const completeDraftMessage = () => {
    const prefix = managerId === asmData?.behavior?.first_approver_id ? '一次' : '二次'
    return `${prefix}評価を下書き保存しました`
  }

  const getInitInfo = async () => {
    await UserServices.getRole()
      .then(async res => {
        if (res.success) {
          const managerId = res.data.id
          setManagerId(managerId)
          await SelfAssessmentService.getStaffAssessmentDetail({
            userId: userId,
            eventId: eventId,
          })
            .then(res => {
              if (res.success) {
                const evaluationsData = []
                const isFirst = res.data?.behavior?.first_approver_id === managerId
                setIsFirst(isFirst)
                for (let i = 0; i < res.data?.behavior?.items.length; i++) {
                  const dataItem = res.data?.behavior?.items[i]
                  for (let j = 0; j < dataItem.children.length; j++) {
                    const evaluationItemData = {
                      id: dataItem.children[j].id,
                      ev_id: dataItem.children[j].evaluation.id,
                      score: isFirst
                        ? res.data?.behavior?.first_draft_at ? dataItem.children[j].evaluation.first_draft_score : dataItem.children[j].evaluation.self_score
                        : res.data?.behavior?.second_draft_at ? dataItem.children[j].evaluation.second_draft_score : dataItem.children[j].evaluation.first_approver_score,
                    }
                    evaluationsData.push(evaluationItemData)
                  }
                }

                const tableDataCustom = res.data.behavior.items.map(datum => {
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

                setTableData(tableDataCustom)
                setEvaluations(evaluationsData)
                setAsmData(res.data)
                setLimitPoint(res.data.behavior.behavior_level_max)
                setLevelDesc(res.data.behavior.behavior_level_desc)
                console.log(res.data.behavior.second_draft_comment)
                managerMessage.current = isFirst ? res.data.behavior.first_draft_comment ? res.data.behavior.first_draft_comment : '' : res.data.behavior.second_draft_comment ? res.data.behavior.second_draft_comment : ''
              } else {
                Alert.alert(res.message)
              }
            })
            .catch(error => {
              Alert.alert(error.message)
            })
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
    setLoading(false)
  }

  const checkfordraft = async () => {
    if (managerMessage.current.trim() === '') {
      setValidMessage("評価コメントを入力してください")
    } else {
      setValidMessage("")
      setShowPopUp(false)
      draft()
    }
  }

  const checkforsubmit = async () => {
    if (managerMessage.current.trim() === '') {
      setValidMessage("評価コメントを入力してください")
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
      userId,
      eventId,
      submitData: { evaluations, comment: managerMessage.current },
    }
    await SelfAssessmentService.submitEvaluationsDraft(data)
      .then(res => {
        if (res.success) {
          setIsOpenDraftSuccess(true)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  useEffect(() => {
    getInitInfo()
  }, [])

  const submit = async () => {
    for (let i = 0; i < evaluations.length; i++) {
      if (!evaluations[i].score) {
        evaluations[i].score = 1
      }
    }
    const data = {
      userId,
      eventId,
      submitData: { evaluations, comment: managerMessage.current },
    }
    await SelfAssessmentService.submitEvaluations(data)
      .then(res => {
        if (res.success) {
          setIsOpenSuccess(true)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  useEffect(() => {
    getInitInfo()
  }, [])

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
                評価コメント
              </Text>
              <TouchableOpacity
                style={{ position: 'absolute', right: 10, padding: 5 }}
                onPress={() => setShowPopUp(false)}>
                <AntDesign name="close" size={24} color={Colors.white} />
              </TouchableOpacity>
            </View>

            <View style={[Gutters.regularTMargin, Gutters.smallHPadding]}>
              <Text allowFontScaling={false} style={(Fonts.textsmall, { marginTop: 20, marginBottom: 10 })}>
                フィードバック（評価期間の総評）
              </Text>
              <TextInput
                allowFontScaling={false}
                style={[Common.textInputMulti]}
                onChange={e => {
                  managerMessage.current = e.nativeEvent.text
                }}
                multiline={true}
                placeholder={isFirst ? '一次評価コメント' : '二次評価コメント'}
                numberOfLines={4}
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
              }}>
              <View style={[Common.button.base, Gutters.smallMargin]}>
                <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textWhite]}>
                  {t('approveAndSend')}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  )

  return (
    <View style={[Layout.fill]}>
      <KeyboardAvoidingView
        enabled={true}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={Layout.fill}
        keyboardVerticalOffset={-40}>
        <BaseModal
          // isNotification
          isOpen={isOpenConfirm}
          message={t('doYouReallyApprove')}
          onSave={() => {
            setIsOpenConfirm(false)
            submit()
          }}
          onCancel={() => {
            setIsOpenConfirm(false)
          }}
        />
        <Header isShowBack title={t('behavioralAsm')} />
        <ScrollView showsVerticalScrollIndicator={false}>
          {loading ? (
            <ActivityIndicator size="large" color={Colors.grey1} />
          ) : (
            <View style={[Layout.fill, Gutters.smallHPadding, Gutters.smallTMargin]}>
              <DetailMember data={asmData} />
              <View>
                <Text
                  allowFontScaling={false}
                  style={[
                    Fonts.textCenter,
                    Fonts.textBold,
                    Fonts.textSmall,
                    Gutters.largeTMargin,
                    { color: Colors.blue },
                  ]}>
                  {asmData.behavior.name}
                </Text>

                {managerId === asmData?.behavior?.first_approver_id && (
                  <TableCustom
                    numberOfColumns={4}
                    renderData={tableData}
                    evaluateData={evaluations}
                    onSetScore={setEvaluations}
                    limitPoint={limitPoint}
                    levelDesc={levelDesc}
                  />
                )}

                {managerId === asmData?.behavior?.second_approver_id && (
                  <TableCustom
                    numberOfColumns={5}
                    renderData={tableData}
                    evaluateData={evaluations}
                    onSetScore={setEvaluations}
                    limitPoint={limitPoint}
                    levelDesc={levelDesc}
                  />
                )}
              </View>
              <View style={Gutters.largeTMargin}>
                <Text style={[Fonts.textTiny, Fonts.textBold]}>
                自己評価コメント
                </Text>
                <Text style={[Gutters.smallTMargin, Fonts.textTiny]}>
                {asmData.behavior.self_comment}
                </Text>
              </View>
              {!isFirst ? 
                <View style={Gutters.largeTMargin}>
                    <Text style={[Fonts.textTiny, Fonts.textBold]}>
                    一次評価コメント：{asmData.behavior.first_approver_name}
                    </Text>
                    <Text style={[Gutters.smallTMargin, Fonts.textTiny]}>
                    {asmData.behavior.first_approver_comment}
                    </Text>
                </View> : null
              }
              
              <View style={Gutters.largeVMargin} />
              <View style={Gutters.largeVMargin} />
            </View>
          )}
        </ScrollView>

        {!loading && (
          <View style={[Layout.fullWidth, Layout.positionAbsolute, { bottom: 0 }]}>
            <TouchableOpacity onPress={() => setShowPopUp(true)}>
              <View style={[Common.button.base, Gutters.smallMargin]}>
                <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textWhite]}>
                  {t('draftOrSend')}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAvoidingView>
      <PopUp />
      <BaseModal
        isNotification
        isOpen={isOpenSuccess}
        message={completeMessage()}
        onSave={() => {
          setIsOpenSuccess(false)
          navigation.goBack()
        }}
      />
      <BaseModal
        isNotification
        isOpen={isOpenDraftSuccess}
        message={completeDraftMessage()}
        onSave={() => {
          setIsOpenDraftSuccess(false)
          navigation.goBack()
        }}
      />
    </View>
  )
}

export default SelfAsmConfirmationDetailContainer
