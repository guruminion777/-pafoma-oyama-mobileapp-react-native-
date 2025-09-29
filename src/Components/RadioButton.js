import React, { useEffect, useState } from 'react'
import { TouchableOpacity, View, Text, Modal, Alert, Dimensions } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import RadioButtonRN from 'radio-buttons-react-native'
import { UserServices } from '../Services/UserServices'
import { BaseModal } from '@/Components'

const { width } = Dimensions.get('window')

const RadioModal = ({ data, modalVisible1 }) => {
  const { t } = useTranslation()
  const [answer, setAnswer] = useState(null)
  const [listQuestion, setListQuestion] = useState([])
  const [isNULL, setIsNULL] = useState(false)
  const [nextItem, setNextItem] = useState(0)
  const [modalVisible, setModalVisible] = useState(false)
  const [isOpenConfirm, setIsOpenConfirm] = useState(false)
  const { Common, Fonts, Layout, Gutters, Colors, BackgroundColors, BorderColors } = useTheme()

  useEffect(() => {
    getListQuestion().then(() => {
      getIsEnd()
    })
  }, [])

  const getIsEnd = async () => {
    await UserServices.getIsEnd()
      .then(res => {
        if (res.success) {
          var date = ` ${res.data?.shiftsEnded[res.data?.shiftsEnded?.length - 1]?.day.replace(/-/g, '/')} ${
            res.data?.shiftsEnded[res.data?.shiftsEnded?.length - 1]?.time_to
          }`
          var timeStamp = new Date(date).getTime()
          var timeStampNow = Date.now()

          if (timeStampNow - timeStamp < 43200000) {
            setModalVisible(listQuestion?.length === 0 ? false : res.data?.isEnd)
          } else {
            setModalVisible(false)
          }
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const getListQuestion = async () => {
    await UserServices.getListQuestion()
      .then(res => {
        if (res.success) {
          for (let i = 0; i < res.data.length; i++) {
            const answer = []
            for (let j = 0; j < res.data[i].answer.length; j++) {
              answer.push({
                id: res.data[i].answer[j].id,
                label: res.data[i].answer[j].answer,
              })
            }

            let item = {
              id_question: res.data[i].id,
              title: res.data[i].question,
              answer: answer,
            }
            listQuestion.push(item)
          }
          setListQuestion(listQuestion)
          console.log('length list:', listQuestion.length)
        } else {
          console.log('lối lỗi')
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const submit = () => {
    UserServices.submitAnswer(listQuestion[nextItem].id_question, answer)
      .then(res => {
        if (res.success) {
          console.log(res.message)
          next()
        } else {
          console.log(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const next = () => {
    if (nextItem >= 0 && nextItem < listQuestion.length - 1) {
      setNextItem(nextItem + 1)
    } else {
      setNextItem(listQuestion.length - 1)
    }
  }

  const result = e => {
    setAnswer(e.id)

    return answer
  }

  return (
    <View>
      <Modal visible={modalVisible} transparent={true} animationType="slide">
        <View style={[Layout.fill, Layout.center]}>
          <View
            style={[Layout.fullSize, Layout.positionAbsolute, BackgroundColors.text, { opacity: 0.6 }]}
            activeOpacity={0}
          />
          <View style={[Layout.fill, Layout.center]}>
            <View
              style={[
                { width: width * 0.9 },
                BackgroundColors.white,
                BorderColors.blueBoder2,
                Common.smallBorderRadius,
              ]}
            >
              <View style={[Gutters.smallPadding, Layout.center, { borderRadius: 5 }, BackgroundColors.blue]}>
                <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textWhite]}>
                  勤務終了後アンケート
                </Text>
              </View>
              <View style={Gutters.largePadding}>
                <Text allowFontScaling={false} style={Fonts.textRegular}>
                  {/* 今日の仕事はどうでしたか？ */}
                  {listQuestion[nextItem]?.title}
                </Text>
              </View>

              <RadioButtonRN
                style={{ paddingHorizontal: 30, marginBottom: 10 }}
                data={listQuestion[nextItem]?.answer}
                activeColor={Colors.blue}
                box={false}
                selectedBtn={item => {
                  result(item)
                }}
              />

              <View style={[Layout.center, Gutters.largeTMargin, Gutters.regularPadding]}>
                <TouchableOpacity
                  onPress={() => {
                    if (answer == null) {
                      setIsNULL(true)
                    } else {
                      submit()
                      nextItem === listQuestion.length - 1 ? setIsOpenConfirm(true) : null
                      nextItem === listQuestion.length - 1 ? setModalVisible(!modalVisible) : null
                    }
                  }}
                  style={[Layout.fullWidth, Common.button.base, BackgroundColors.blue]}
                >
                  <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textWhite, Fonts.textBold]}>
                    {t('send')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    setModalVisible(false)
                  }}
                  style={[
                    Gutters.regularTMargin,
                    Common.button.outline,
                    Common.smallBorderRadius,
                    BorderColors.grey1Boder2,
                  ]}
                >
                  <Text
                    allowFontScaling={false}
                    style={[
                      // Fonts.textSmall,
                      { color: Colors.grey1 },
                      Fonts.textBold,
                    ]}
                  >
                    {t('dontAnswer')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
        <BaseModal
          isNotification
          isOpen={isNULL}
          message={t('chooseYourChoice')}
          onSave={() => {
            setIsNULL(false)
          }}
        />
      </Modal>

      <BaseModal
        isNotification
        isOpen={isOpenConfirm}
        message={t('ThanksForYourHardWork')}
        onSave={() => {
          setIsOpenConfirm(false)
        }}
      />
    </View>
  )
}

export default RadioModal
