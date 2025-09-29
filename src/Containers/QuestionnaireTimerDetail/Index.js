import React, { useState, useEffect, useRef } from 'react'
import { View, Text, Dimensions, ActivityIndicator, Alert, TextInput } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, BaseModal } from '@/Components'
import { useNavigation } from '@react-navigation/native'
import { FlatList, TouchableOpacity } from 'react-native-gesture-handler'
import * as Progress from 'react-native-progress'

import CheckBox from '@react-native-community/checkbox'
import { SurveyServices } from '@/Services/SurveyServices'
import LoadingView from '../../Components/loadingModal'
import {RadioGroup, RadioButton} from 'react-native-flexi-radio-button'
import { useDispatch } from 'react-redux'
import GetUnRead from '@/Store/News/GetUnRead'

const { width } = Dimensions.get('window')

const QuestionnaireTimerDetailContainer = ({ route }) => {
  const { t } = useTranslation()
  const { Common, Images, Fonts, Gutters, Layout, Colors, BackgroundColors, BorderColors } = useTheme()
  const navigation = useNavigation()
  const [checked, setChecked] = useState(0)
  const refContainer = useRef()
  const [indexQuestion, setIndexQuestion] = useState(0)
  const [progressBar, setprogressBar] = useState(0)
  const [detailSurveys, setDetailSurvey] = useState()
  const [loading, setLoading] = useState(true)
  const [dataquestion, SetDataQuestion] = useState([])
  const [isOpenConfirm, setIsOpenConfirm] = useState(false)
  const [messageInvalid, setMessageInvalid] = useState()
  const [isInvalid, setIsInvalid] = useState(false)
  const [loadingAnswer, setLoadingAnswer] = useState(false)
  const dispatch = useDispatch()

  useEffect(() => {
    setLoading(true)
    Promise.all([SurveyServices.getDetailSurvey(route.params?.id), SurveyServices.readingSurvey(route.params?.id)])
      .then(res => {
        console.log(res)
        if (res[0].success) {
          dispatch(GetUnRead.action())
          setLoading(false)
          setDetailSurvey(res[0].data)
        } else {
          setLoading(false)
          setTimeout(() => {
            Alert.alert(res[0].message)
          }, 500)
        }
      })
      .catch(error => {
        setLoading(false)
        setTimeout(() => {
          Alert.alert(error.message)
        }, 500)
      })
  }, [route.params?.id])

  const selectedBtn = (e, index, item) => {
    const indexAnswer = dataquestion.filter(e => e.indexAnswer === index)
    let temp = checked
    if (e) {
      if (indexAnswer.length > 0) {
        dataquestion[dataquestion.indexOf(indexAnswer[0])].answer.push(item.answer_content)
      } else {
        dataquestion.push({
          survey_id: detailSurveys.questions[index].survey_id,
          question_id: detailSurveys.questions[index].id,
          answer: [item.answer_content],
          indexAnswer: index,
        })
        temp++
        setChecked(temp)
      }
      SetDataQuestion([...dataquestion])
    } else {
      dataquestion[dataquestion.indexOf(indexAnswer[0])].answer.splice(
        dataquestion[dataquestion.indexOf(indexAnswer[0])].answer.indexOf(item.answer_content),
        1
      )
      if (dataquestion[dataquestion.indexOf(indexAnswer[0])].answer.length == 0) {
        dataquestion.splice(dataquestion.indexOf(indexAnswer[0]), 1)
        temp--
        setChecked(temp)
      }
      SetDataQuestion([...dataquestion])
    }
    setprogressBar(temp / detailSurveys.questions.length)
  }

  const onRadioSelect = (selectIndex, index, item) => {
    const indexAnswer = dataquestion.filter(e => e.indexAnswer === index)
    let temp = checked

    if (indexAnswer.length > 0) { 
        dataquestion[dataquestion.indexOf(indexAnswer[0])].answer.splice(
        0,
        1
        )
        dataquestion[dataquestion.indexOf(indexAnswer[0])].answer.push(item.answer_choice[selectIndex].answer_content)
        temp--
    } else {
        dataquestion.push({
            survey_id: detailSurveys.questions[index].survey_id,
            question_id: detailSurveys.questions[index].id,
            answer: [item.answer_choice[selectIndex].answer_content],
            indexAnswer: index,
          })
    }
    
    temp++
    setChecked(temp)
    SetDataQuestion([...dataquestion])
    setprogressBar(temp / detailSurveys.questions.length)
  }

  const onTextChange = (text, index, item) => {
    const indexAnswer = dataquestion.filter(e => e.indexAnswer === index)
    let temp = checked

    if (indexAnswer.length > 0) { 
        dataquestion[dataquestion.indexOf(indexAnswer[0])].answer.splice(
        0,
        1
        )
        dataquestion[dataquestion.indexOf(indexAnswer[0])].answer.push(text)
    } else {
        dataquestion.push({
            survey_id: detailSurveys.questions[index].survey_id,
            question_id: detailSurveys.questions[index].id,
            answer: [text],
            indexAnswer: index,
          })
        temp++
    }
    
    if(text.trim() === '') {
        dataquestion.splice(dataquestion.indexOf(indexAnswer[0]), 1)
        temp--
    }
      
    setChecked(temp)
    SetDataQuestion([...dataquestion])
    setprogressBar(temp / detailSurveys.questions.length)
  }

  const handleSubmit = () => {
    console.log('submitData', dataquestion)

    if(loadingAnswer) {
      return
    }
    setLoadingAnswer(true)

    SurveyServices.submitSurvey(dataquestion)
      .then(res => {
        if (res.success) {
          console.log('res.success', res.message)
          if (res.message === 'おめでとうございます！テストに合格しました。') {
            setMessageInvalid('おめでとうございます！\nテストに合格しました。')
          } else {
            setMessageInvalid(res.message)
          }
          setIsInvalid(true)
        } else {
          setMessageInvalid(res.message)
          setIsInvalid(true)
        }
        setLoadingAnswer(false)
      })
      .catch(error => {
        Alert.alert(error.message)
        setLoadingAnswer(false)
      })
  }

  

  const renderItem = ({ item, index }) => {
    return (
      <View style={[Gutters.smallPadding, { width: width - 20 }]}>
        <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold, Gutters.smallBMargin]}>
          {item.question_title}
        </Text>

        <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.smallBMargin]}>
          {item.question_content}
        </Text>

        {item.question_type == 1 &&
            <View style={[Gutters.regularTMargin, Gutters.smallHPadding]}>
                <TextInput
                    style={[Common.textInputMulti]}
                    multiline={true}
                    numberOfLines={4}
                    onChangeText={text => onTextChange(text, index, item)}
                    />
            </View>
        }

        {item.question_type === 2 &&
         <RadioGroup
            color={Colors.blue}
            onSelect={(selectIndex, value) => onRadioSelect(selectIndex, index, item)}
        >
            {item.answer_choice?.map(element => {
                return(
                    <RadioButton 
                    value={dataquestion.filter(e => e.indexAnswer === index)[0]?.answer.includes(element.answer_content)}
                    color={Colors.blue} >
                        <Text>{element.answer_content}</Text>
                    </RadioButton>
                );
            })}
        </RadioGroup>
        }

        {item.question_type === 3 && 
            item.answer_choice?.map(element => {
                return (
                  <View style={[Layout.row, Gutters.smallBPadding]}>
                    <CheckBox
                      disabled={
                        item.allow_multi_answers === 0
                          ? dataquestion.filter(e => e.indexAnswer === index)[0]?.answer.length > 0
                            ? dataquestion.filter(e => e.indexAnswer === index)[0]?.answer.includes(element.answer_content)
                              ? false
                              : true
                            : false
                          : false
                      }
                      // value={isSelected}
                      value={dataquestion.filter(e => e.indexAnswer === index)[0]?.answer.includes(element.answer_content)}
                      onValueChange={e => selectedBtn(e, index, element)}
                      boxType={'square'}
                      tintColors={{ true: Colors.blue }}
                      onTintColor={Colors.blue}
                      onCheckColor={Colors.blue}
                    />
      
                    <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.tinyTMargin, Gutters.tinyHMargin]}>
                      {element.answer_content}
                    </Text>
                  </View>
                )
              })
        }

        {item.question_type === 4 &&
         <RadioGroup
            color={Colors.blue}
            onSelect={(selectIndex, value) => onRadioSelect(selectIndex, index, item)}
        >
            {item.answer_choice?.map(element => {
                return(
                    <RadioButton 
                    value={dataquestion.filter(e => e.indexAnswer === index)[0]?.answer.includes(element.answer_content)}
                    color={Colors.blue} >
                        <Text>{element.answer_content}</Text>
                    </RadioButton>
                );
            })}
        </RadioGroup>
        }

        {item.question_type === 5 && 
            item.answer_choice?.map(element => {
                return (
                  <View style={[Layout.row, Gutters.smallBPadding]}>
                    <CheckBox
                      disabled={
                        item.allow_multi_answers === 0
                          ? dataquestion.filter(e => e.indexAnswer === index)[0]?.answer.length > 0
                            ? dataquestion.filter(e => e.indexAnswer === index)[0]?.answer.includes(element.answer_content)
                              ? false
                              : true
                            : false
                          : false
                      }
                      // value={isSelected}
                      value={dataquestion.filter(e => e.indexAnswer === index)[0]?.answer.includes(element.answer_content)}
                      onValueChange={e => selectedBtn(e, index, element)}
                      boxType={'square'}
                      tintColors={{ true: Colors.blue }}
                      onTintColor={Colors.blue}
                      onCheckColor={Colors.blue}
                    />
      
                    <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.tinyTMargin, Gutters.tinyHMargin]}>
                      {element.answer_content}
                    </Text>
                  </View>
                )
              })
        }
      </View>
    )
  }

  const onPress = type => {
    let index = indexQuestion
    if (type === 0) {
      if (indexQuestion !== 0) {
        index = indexQuestion - 1
      }
    } else {
      if (indexQuestion !== detailSurveys.questions.length - 1) {
        index = indexQuestion + 1
      } else {
        setIsOpenConfirm(true)
        // Alert.alert(t('congrate'), t('msgDoneQuestion'), [
        //   {
        //     text: t('yes'),
        //     onPress: () => {
        //       // navigation.goBack()
        //       handleSubmit()
        //       // indexQuestion == detailSurveys.questions.length - 1
        //       //   ? Alert.alert('お疲れさまでした ！')
        //       //   : null
        //     },
        //   },
        // ])
      }
    }
    console.log(index)
    refContainer.current.scrollToIndex({ animated: true, index })
    setIndexQuestion(index)
  }
  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header isShowBack title={t('questionnaire')} rightIcon iconName={Images.questionnaireTest} />
      {loading ? (
        <ActivityIndicator size="large" color={Colors.grey1} />
      ) : detailSurveys?.questions.length === 0 ? (
        <View style={[Layout.fill, Layout.center]}>
          <Text allowFontScaling={false} style={[]}>
            {t('noQuestion')}
          </Text>
        </View>
      ) : (
        <View style={Gutters.smallHPadding}>
          {detailSurveys?.questions[indexQuestion].required_optional ? (
            <Text
              allowFontScaling={true}
              style={[
                Fonts.textSmall,
                Fonts.textBold,
                { color: Colors.red3 },
                [Gutters.smallTMargin, Gutters.smallHPadding],
              ]}>
              {t('required')}
            </Text>
          ) : null}
          <FlatList
            data={detailSurveys?.questions}
            keyExtractor={(item, index) => index.toString()}
            renderItem={renderItem}
            style={[Gutters.smallTMargin]}
            horizontal
            scrollEnabled={false}
            ref={refContainer}
            showsHorizontalScrollIndicator={false}
          />
          <View style={Gutters.largeTMargin}>
            <View style={Layout.center}>
              <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.smallVMargin]}>
                {t('resProgressRate')} {(progressBar * 100).toFixed(0)}%
              </Text>
              <Progress.Bar progress={progressBar} width={width * 0.8} color={Colors.blue} />
            </View>
            <View style={[Layout.row, Layout.center, Gutters.largeTMargin]}>
              <TouchableOpacity
                style={[Common.button.outline, Gutters.largeRMargin, BorderColors.greyBoder1]}
                onPress={() => onPress(0)}
                disabled={indexQuestion === 0}>
                <Text allowFontScaling={false} style={[Fonts.smallText]}>
                  {t('forward')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  Common.button.base,
                  detailSurveys?.questions[indexQuestion].required_optional && dataquestion.filter(e => e.indexAnswer === indexQuestion).length == 0
                    ? BackgroundColors.grey1
                    : BackgroundColors.blue,
                ]}
                disabled={detailSurveys?.questions[indexQuestion].required_optional && dataquestion.filter(e => e.indexAnswer === indexQuestion).length == 0}
                onPress={() => {
                  onPress(1)
                }}>
                <Text allowFontScaling={false} style={[Fonts.smallText, Fonts.textWhite]}>
                  {indexQuestion === (detailSurveys?.questions.length ?? 0) - 1 ? t('done') : t('previous')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
      {loadingAnswer && <LoadingView />}
      <BaseModal
        // isNotification
        isOpen={isOpenConfirm}
        message={t('areYouSureAnswer')}
        onSave={() => {
          setIsOpenConfirm(false)
          handleSubmit()
        }}
        onCancel={() => {
          setIsOpenConfirm(false)
        }}
      />
      <BaseModal
        isNotification
        isOpen={isInvalid}
        message={messageInvalid}
        onSave={() => {
          setIsInvalid(false)
          navigation.goBack()
        }}
      />
    </View>
  )
}

export default QuestionnaireTimerDetailContainer
