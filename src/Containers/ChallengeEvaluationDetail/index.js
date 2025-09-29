import React, { useState, useEffect, useCallback, useMemo } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Dimensions,
  TextInput,
  ActivityIndicator,
  Alert,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, BaseModal } from '../../Components'
import { FlatList, ScrollView } from 'react-native-gesture-handler'
import { useNavigation } from '@react-navigation/native'
import { Table, TableWrapper, Row, Cell } from 'react-native-table-component'
import CheckBox from '@react-native-community/checkbox'
import { SkillMapServices } from '../../Services/SkillMapServices'
import LoadingView from '../../Components/loadingModal'
import AntDesign from 'react-native-vector-icons/AntDesign'
import * as Progress from 'react-native-progress'
import DashedLine from 'react-native-dashed-line'
import Styles from '../../Theme/container/Challenge'
const { height, width } = Dimensions.get('window')

const ChallengeEvaluationDetailContainer = ({ route }) => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout, Images, Colors, BackgroundColors, BorderColors } = useTheme()
  const styles = Styles(Common, Fonts, Gutters, Layout, Images, Colors, BackgroundColors, BorderColors)
  const navigation = useNavigation()
  const [count, setCount] = useState(0)
  const [answer, setAnswer] = useState([])
  const [total, setTotal] = useState(0)
  const [holeData, setHoleDate] = useState([])
  const [kitchenData, setKitchenDate] = useState([])
  const [managerData, setManagerDate] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingSubmitChallenge, setLoadingSubmitChallenge] = useState(false)
  const [mess, setMess] = useState('')
  const [openModal, setOpenModal] = useState(false)
  const [userData, setUserData] = useState()
  const [isLimit, setIsLimit] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isSubmit, setIsSubmit] = useState(false)
  const [message, setMessage] = useState()
  const [dataRate, setDataRate] = useState([])
  const [dataChart, setDataChart] = useState([])
  const userId = route.params
  let managerMessage

  useEffect(() => {
    getList()
    getRateUser()
  }, [getList, getRateUser])

  useEffect(() => {
    setCount(answer.length)
  }, [answer])

  const notAllowedAnswers = useCallback(() => {
    const results = []
    userData?.learnedSkills?.forEach(skill => {
      skill.medium_items.forEach(item => {
        if (item.is_mastered && !answer.includes(item.id)) {
          results.push(item)
        }
      })
    })

    return results
  }, [userData, answer])

  const notAllowedAnswersText = useCallback(() => {
    return notAllowedAnswers()
      .map(a => {
        return `【${a.name_medium}】 ${a.item_content}`
      })
      .join('\n')
  }, [notAllowedAnswers])

  const getIdsArray = useCallback(data => {
    let masterSkillList = []
    for (let i = 0; i < data?.learnedSkills?.length; i++) {
      let arrayItem = data?.learnedSkills[i]
      for (let j = 0; j < arrayItem?.medium_items?.length; j++) {
        if (arrayItem?.medium_items[j]?.is_mastered === 1) {
          masterSkillList.push(arrayItem?.medium_items[j]?.id)
        }
      }
    }
    return masterSkillList
  }, [])

  const getList = useCallback(async () => {
    await SkillMapServices.getChallengeEvalutionList(userId)
      .then(res => {
        if (res.success) {
          setUserData(res.data)
          setAnswer(getIdsArray(res.data))
          setTotal(getIdsArray(res.data).length)
          for (let i = 0; i < res.data?.learnedSkills?.length; i++) {
            let element = res.data?.learnedSkills[i]

            if (element.id == 1) {
              let item = res.data?.learnedSkills[i]?.medium_items
              for (let j = 0; j < element?.medium_items?.length; j++) {
                let item1 = {
                  id: element?.medium_items[j].id,
                  name_medium: element?.medium_items[j]?.name_medium,
                  item_content: element?.medium_items[j]?.item_content,
                  is_mastered: element?.medium_items[j]?.is_mastered == 0 ? false : true,
                }
                holeData.push(item1)
              }
              setHoleDate(holeData)
            } else if (element.id == 2) {
              let item = res.data?.learnedSkills[i]?.medium_items
              for (let j = 0; j < element.medium_items.length; j++) {
                let item2 = {
                  id: element?.medium_items[j]?.id,
                  name_medium: element?.medium_items[j]?.name_medium,
                  item_content: element?.medium_items[j]?.item_content,
                  is_mastered: element?.medium_items[j]?.is_mastered == 0 ? false : true,
                }
                kitchenData.push(item2)
              }
              setKitchenDate(kitchenData)
            } else if (element.id == 3) {
              let item = res.data?.learnedSkills[i]?.medium_items
              for (let j = 0; j < element?.medium_items?.length; j++) {
                let item3 = {
                  id: element?.medium_items[j]?.id,
                  name_medium: element?.medium_items[j]?.name_medium,
                  item_content: element?.medium_items[j]?.item_content,
                  is_mastered: element?.medium_items[j]?.is_mastered == 0 ? false : true,
                }
                managerData.push(item3)
              }

              setManagerDate(managerData)
            }
          }
          // setLoading(false)
        } else {
          // Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
        setLoading(false)
      })
    await SkillMapServices.getRateUser(userId)
      .then(res => {
        if (res.success) {
          setDataChart(res.data?.skill_rate)
          setLoading(false)
          for (let i = 0; i < res.data?.skill_rate?.length; i++) {
            dataRate.push(parseInt(res.data?.skill_rate[i]?.rate) / 100)
          }
          setTimeout(() => {
            setDataRate(dataRate)
          }, 2000)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }, [dataRate, holeData, kitchenData, managerData, userId])

  const getRateUser = useCallback(async () => {
    await SkillMapServices.getRateUser(userId)
      .then(res => {
        if (res.success) {
          setDataChart(res.data.skill_rate)
          setLoading(false)
          for (let i = 0; i < res.data.skill_rate.length; i++) {
            dataRate.push(Number(res.data.skill_rate[i].rate) / 100)
          }
          setTimeout(() => {
            setDataRate(dataRate)
          }, 2000)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }, [dataRate, userId])

  const submit = useCallback(
    message => {
      const submitData = {
        ids: answer,
        not_ids: [],
        messages: message,
        user_id: parseInt(userId),
      }
      setOpenModal(false)
      setLoadingSubmitChallenge(true)
      SkillMapServices.submitChallengeEvaluation(submitData)
        .then(res => {
          if (res.success) {
            setLoadingSubmitChallenge(false)
          } else {
            setLoadingSubmitChallenge(false)
          }
          setMessage(res.message)
          setIsSuccess(true)
        })
        .catch(error => {
          setLoadingSubmitChallenge(false)
          setTimeout(() => {
            Alert.alert(error.message)
          }, 300)
        })
    },
    [answer, userId]
  )

  const TableCustom = useCallback(
    ({ color, headerColor, data }) => (
      <Table borderStyle={BorderColors.greyBoder2} style={Gutters.smallVMargin}>
        <Row
          allowFontScaling={false}
          data={[t('classification'), t('project'), t('acquired')]}
          flexArr={[1, 4, 1]}
          height={40}
          textStyle={styles.rowCustom}
          style={headerColor}
        />
        {data
          .filter(d => d.is_mastered)
          .map(item => (
            <TableWrapper key={item.id} style={Layout.row}>
              <Cell
                allowFontScaling={false}
                data={item.name_medium}
                flex={1}
                textStyle={[Gutters.smallMargin, Fonts.textTiny, Fonts.textCenter]}
              />
              <Cell
                allowFontScaling={false}
                data={item.item_content}
                flex={4}
                textStyle={[Gutters.smallMargin, Fonts.textTiny]}
              />
              <Cell
                allowFontScaling={false}
                data={
                  <View style={Layout.center}>
                    <CheckBox
                      // disabled={
                      //   answer.length >= userData?.staff_info?.store?.skill_sheet?.possible_challenge_one_time
                      //     ? answer.includes(item.id)
                      //       ? false
                      //       : true
                      //     : false
                      // }
                      value={answer.includes(item.id)}
                      onValueChange={() => {
                        if (answer.includes(item.id)) {
                          const masteredList = [...answer]
                          const id = masteredList.indexOf(item.id)
                          masteredList.splice(id, 1)
                          setAnswer(masteredList)
                        } else {
                          const masteredList = [...answer, item.id]
                          setAnswer(masteredList)
                        }
                        // if (answer.length <= userData?.staff_info?.store?.skill_sheet?.possible_challenge_one_time - 1) {
                        //   if (answer.includes(item.id)) {
                        //     const masteredList = [...answer]
                        //     const id = masteredList.indexOf(item.id)
                        //     masteredList.splice(id, 1)
                        //     setAnswer(masteredList)
                        //   } else {
                        //     const masteredList = [...answer]
                        //     masteredList.push(item.id)
                        //     if (
                        //       masteredList.length ===
                        //       userData?.staff_info?.store?.skill_sheet?.possible_challenge_one_time
                        //     ) {
                        //       setIsLimit(true)
                        //     }
                        //     setAnswer(masteredList)
                        //   }
                        // } else {
                        //   if (answer.includes(item.id)) {
                        //     const masteredList = [...answer]
                        //     const id = masteredList.indexOf(item.id)
                        //     masteredList.splice(id, 1)
                        //     setAnswer(masteredList)
                        //   } else {
                        //     setIsLimit(true)
                        //   }
                        // }
                      }}
                    />
                  </View>
                }
                flex={1}
                textStyle={[Gutters.smallMargin, Fonts.textSmall, Fonts.textCenter]}
                style={answer.includes(item.id) ? { backgroundColor: color } : BackgroundColors.transparent}
              />
            </TableWrapper>
          ))}
      </Table>
    ),
    [answer, userData]
  )

  const getBackgroundColors = index => {
    switch (index) {
      case 0:
        return BackgroundColors.blue
      case 1:
        return BackgroundColors.yellow
      case 2:
        return BackgroundColors.green
      case 3:
        return BackgroundColors.brown
      case 4:
        return BackgroundColors.blue
      case 5:
        return BackgroundColors.yellow
      case 6:
        return BackgroundColors.green
      case 7:
        return BackgroundColors.brown
      case 8:
        return BackgroundColors.blue
      case 9:
        return BackgroundColors.yellow
    }
  }
  const getSelectColors = index => {
    switch (index) {
      case 0:
        return Colors.blue2
      case 1:
        return Colors.yellow1
      case 2:
        return Colors.green2
      case 3:
        return Colors.brown1
      case 4:
        return Colors.blue2
      case 5:
        return Colors.yellow1
      case 6:
        return Colors.green2
      case 7:
        return Colors.brown1
      case 8:
        return Colors.blue2
      case 9:
        return Colors.yellow1
    }
  }
  const getChartBarColors = index => {
    switch (index) {
      case 0:
        return Colors.blue
      case 1:
        return Colors.yellow
      case 2:
        return Colors.green
      case 3:
        return Colors.brown
      case 4:
        return Colors.blue
      case 5:
        return Colors.yellow
      case 6:
        return Colors.green
      case 7:
        return Colors.brown
      case 8:
        return Colors.blue
      case 9:
        return Colors.yellow
    }
  }

  const getBorderColors = index => {
    switch (index) {
      case 0:
        return BorderColors.blueBoder2
      case 1:
        return BorderColors.yellowBoder2
      case 2:
        return BorderColors.greenBoder2
      case 3:
        return BorderColors.brownBoder2
      case 4:
        return BorderColors.blueBoder2
      case 5:
        return BorderColors.yellowBoder2
      case 6:
        return BorderColors.greenBoder2
      case 7:
        return BorderColors.brownBoder2
      case 8:
        return BorderColors.blueBoder2
      case 9:
        return BorderColors.yellowBoder2
    }
  }
  const PopUp = () => (
    <Modal visible={openModal} transparent={true}>
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={[Layout.fill, Layout.center]}>
          <View style={styles.popUp1} />
          <View style={styles.popUp2}>
            <View style={styles.popUp3}>
              <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold, Fonts.textWhite]}>
                承認メッセージ
              </Text>
              <TouchableOpacity
                style={{ position: 'absolute', right: 10, padding: 5 }}
                onPress={() => setOpenModal(false)}>
                <AntDesign name="close" size={24} color={Colors.white} />
              </TouchableOpacity>
            </View>
            <View style={[Gutters.smallTMargin, Gutters.largeHPadding]}>
              <View style={styles.popUp4}>
                <Text allowFontScaling={false} style={styles.textPopUp}>
                  {t('numberOfApproval')} {count}
                </Text>
                <Text allowFontScaling={false} style={Fonts.textSmall}>
                  /{total}({t('numberOfChallenges')})
                </Text>
              </View>
            </View>
            <View style={[Gutters.regularTMargin, Gutters.smallHPadding]}>
              <Text allowFontScaling={false} style={Fonts.textsmall}>
                {t('message')}
              </Text>
              <TextInput
                allowFontScaling={false}
                style={[Common.textInputMulti]}
                onChangeText={text => {
                  managerMessage = text
                }}
                multiline={true}
                numberOfLines={4}
              />
            </View>
            {!!notAllowedAnswersText() && (
              <View style={[Gutters.regularTMargin, Gutters.smallHPadding]}>
                <Text allowFontScaling={false} style={Fonts.textsmall}>
                  未承認項目
                </Text>
                <TextInput
                  allowFontScaling={false}
                  style={[Common.textInputMulti]}
                  readOnly={true}
                  selectTextOnFocus
                  onChangeText={text => {
                    managerMessage = text
                  }}
                  multiline={true}
                  numberOfLines={4}
                  value={notAllowedAnswersText()}
                />
              </View>
            )}
            <TouchableOpacity
              onPress={() => {
                setMess(managerMessage)
                setIsSubmit(true)
                setOpenModal(false)
              }}
              style={Gutters.largeVMargin}>
              <View style={[Common.button.base, Gutters.smallMargin]}>
                <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textWhite]}>
                  {t('send')}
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
      <Header isShowBack title={t('challengeEvaluation')} rightIcon iconName={Images.skillMap} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {loading ? (
          <ActivityIndicator size="large" color={Colors.grey1} />
        ) : (
          <View style={[Layout.fill, Gutters.smallHPadding, Gutters.smallTMargin]}>
            {/* <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={dataChart}
              keyExtractor={(_, index) => index}
              renderItem={({ item, index }) => (
                <View style={[Layout.border, Common.smallBorderRadius, Gutters.smallRMargin, getBorderColors(index)]}>
                  <View
                    style={[
                      Gutters.smallPadding,
                      Layout.center,
                      Common.navCustom,
                      { width: width / 3 },
                      getBackgroundColors(index),
                    ]}>
                    <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textWhite]}>
                      {t(item.skill_large_item.item_name)}
                    </Text>
                  </View>
                  <View style={[Layout.fullWidth, Layout.center, Gutters.regularPadding]}>
                    <Text allowFontScaling={false}>{item.rate}%</Text>
                  </View>
                </View>
              )}
            /> */}
            {/* <View style={Gutters.largeTMargin}>
              {dataChart.map((item, index) => (
                <View style={[{ width: width * 0.95 }]}>
                  {index == 0 ? (
                    <View style={[Layout.row, Layout.justifyContentFlexEnd, Gutters.smallBPadding]}>
                      <View
                        style={[
                          {
                            width: width * 0.2,
                          },

                          Layout.alignItemsEnd,
                        ]}>
                        <Text allowFontScaling={false} style={[Fonts.textTiny, { color: Colors.yellow }]}>
                          You did it!
                        </Text>
                      </View>
                      <View style={[{ width: width * 0.22 }, Layout.alignItemsEnd]}>
                        <Text allowFontScaling={false} style={[Fonts.textTiny, { color: Colors.yellow }]}>
                          Speciallist
                        </Text>
                      </View>
                      <View style={[{ width: width * 0.14 }, Layout.alignItemsEnd]}>
                        <Text allowFontScaling={false} style={[Fonts.textTiny, { color: Colors.yellow }]}>
                          Expert
                        </Text>
                      </View>
                      <View style={[{ width: width * 0.16 }, Layout.alignItemsEnd]}>
                        <Text allowFontScaling={false} style={[Fonts.textTiny, { color: Colors.yellow }]}>
                          Master
                        </Text>
                      </View>
                    </View>
                  ) : null}

                  <View
                    style={[
                      {
                        width: width * 0.905,
                      },
                    ]}>
                    <DashedLine
                      style={[
                        {
                          position: 'absolute',
                          right: 0,
                          height: height * 0.123,
                        },
                      ]}
                      dashLength={5}
                      dashThickness={1.2}
                      dashColor={Colors.yellow}
                      axis="vertical"
                    />
                    <View
                      style={[
                        {
                          width: width * 0.75,
                        },
                      ]}>
                      <DashedLine
                        style={[
                          {
                            position: 'absolute',
                            right: 0,
                            height: height * 0.123,
                          },
                        ]}
                        dashLength={5}
                        dashThickness={1.2}
                        dashColor={Colors.yellow}
                        axis="vertical"
                      />
                      <View
                        style={[
                          {
                            width: width * 0.592,
                          },
                        ]}>
                        <DashedLine
                          style={[
                            {
                              position: 'absolute',
                              right: 0,
                              // bottom: -15,
                              height: height * 0.123,
                            },
                          ]}
                          dashLength={5}
                          dashThickness={1.15}
                          dashColor={Colors.yellow}
                          axis="vertical"
                        />
                        <View
                          style={[
                            {
                              width: width * 0.359,
                            },
                          ]}>
                          <DashedLine
                            style={[
                              {
                                position: 'absolute',
                                right: 0,
                                height: height * 0.123,
                              },
                            ]}
                            dashLength={5}
                            dashThickness={1.2}
                            dashColor={Colors.yellow}
                            axis="vertical"
                          />
                          <View style={[Layout.row, Layout.rowHCenter]} key={index}>
                            <View style={[{ width: 50, height: 100 }, Layout.center, BorderColors.greyBorderRight2]}>
                              <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textRight]}>
                                {t(item.skill_large_item.item_name)}
                              </Text>
                            </View>
                            <Progress.Bar
                              progress={dataRate[index] ?? 0}
                              width={width * 0.78}
                              borderRadius={6}
                              height={30}
                              color={getChartBarColors(index)}
                              borderWidth={0}
                            />
                          </View>
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
              ))}
            </View> */}

            <View style={[Gutters.smallTMargin, Gutters.largeHPadding]}>
              <View style={styles.viewText}>
                <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold, { color: Colors.red3 }]}>
                  {t('numberOfApproval')} {count}{' '}
                </Text>
                <Text allowFontScaling={false} style={Fonts.textSmall}>
                  /{total}({t('numberOfChallenges')})
                </Text>
              </View>
            </View>
            <View style={[Layout.fill, Gutters.smallHPadding]}>
              <FlatList
                showsVerticalScrollIndicator={false}
                data={userData?.learnedSkills}
                extraData={{
                  answer,
                  userData,
                }}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item, index }) =>
                  item.medium_items.length !== 0 && (
                    <>
                      <Text allowFontScaling={false} style={styles.textItemLarge}>
                        {item.name_large}
                      </Text>
                      <TableCustom
                        color={getSelectColors(index)}
                        headerColor={getBackgroundColors(index)}
                        data={item.medium_items}
                      />
                    </>
                  )
                }
              />
            </View>
            <View />
          </View>
        )}
      </ScrollView>
      <View style={[Layout.fullWidth, { bottom: 0 }]}>
        <TouchableOpacity onPress={() => setOpenModal(true)} activeOpacity={0.9}>
          <View style={[Common.button.base, Gutters.smallMargin]}>
            <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textWhite]}>
              {t('approve')}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      <PopUp />
      {loadingSubmitChallenge && <LoadingView />}
      <BaseModal
        isNotification
        isOpen={isLimit}
        message={t('msgLimitChallengeSkills')}
        onSave={() => {
          setIsLimit(false)
        }}
      />
      <BaseModal
        isNotification
        isOpen={isSuccess}
        message={message}
        onSave={() => {
          setIsSuccess(false)
          navigation.goBack()
        }}
      />
      <BaseModal
        isOpen={isSubmit}
        message={t('msgConfirmChallenge')}
        onSave={() => {
          setIsSubmit(false)
          submit(mess)
        }}
        onCancel={() => {
          setIsSubmit(false)
        }}
      />
    </View>
  )
}

export default ChallengeEvaluationDetailContainer
