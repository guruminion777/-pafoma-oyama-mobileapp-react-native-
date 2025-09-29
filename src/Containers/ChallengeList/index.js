import React, { useState, useEffect, useCallback } from 'react'
import { View, Text, TouchableOpacity, ActivityIndicator, Alert, FlatList, StyleSheet } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, BaseModal } from '../../Components'
import { useNavigation } from '@react-navigation/native'
import { Table, TableWrapper, Row, Cell } from 'react-native-table-component'
import CheckBox from '@react-native-community/checkbox' 
import { SkillMapServices } from '../../Services/SkillMapServices'
import LoadingView from '../../Components/loadingModal'
import ScreenName from '@/Navigators/Navigators'
import SelectDropdown from 'react-native-select-dropdown';

const ChallengeListContainer = ({ route }) => {
  const { t } = useTranslation()
  const navigation = useNavigation()
  const limit = route.params
  const { Common, Fonts, Gutters, Layout, Images, Colors, BackgroundColors, BorderColors } = useTheme()

  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [loadingSubmitChallenge, setLoadingSubmitChallenge] = useState(false)
  const [answer, setAnswer] = useState([])
  const [not_answer, setNotAnswer] = useState([])
  const [answerCount, setAnswerCount] = useState(0);
  const [messageError, setMessageError] = useState()
  const [isOpenMoDal, setIsOpenMoDal] = useState(false)

  const [isSubmitMoDal, setIsSubmitMoDal] = useState(false)
  const [isLimit, setIsLimit] = useState(false)
  const [messageSuccess, setMessageSuccess] = useState()
  const [isSuccess, setIsSuccess] = useState(false)
  const [fakeData, setFakeData] = useState([])
  const [userSkillItems, setUserSkillItems] = useState([])
  const [selectedSkillSheetId, setSelectedSkillSheetId ] = useState(null)
  const [primeryEvaluator, setPrimeryEvaluator ] = useState(null)
  const getColors = index => {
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
  isSubmitMoDal
  useEffect(() => {
    // getList();
    getUserSkillItems();
    getPrimeryEvaluator();
  }, [])

  useEffect(() => {
    setCount(answer.length)
  }, [answer])

  const getList = async (skill_sheet_id) => {
    let notAnswer = [];
    await SkillMapServices.getChallengeList(skill_sheet_id)
      .then(res => {
        if (res.success) {
          console.log('setFakeData:', res.data);
          setFakeData(res.data)
          for (let i = 0; i < res.data.length; i++) {
            let element = res.data[i]
            for (let j = 0; j < element.medium_items.length; j++) {
              notAnswer.push(element.medium_items[j].ids)
            }
            setNotAnswer(notAnswer)
          }

          setAnswerCount(notAnswer.length);
          console.log('LIST NOT ANSEWWr: ', notAnswer)

          setLoading(false)
        } else {
          setMessageError(res.message)
          setIsOpenMoDal(true)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const getPrimeryEvaluator = async () => {
    await SkillMapServices.getPrimeryEvaluator()
      .then(res => {
        if (res.success) {
          setPrimeryEvaluator(res.data);
          console.log('setPrimeryEvaluator:', res.data)
        } else {
          setMessageError(res.message)
          setIsOpenMoDal(true)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const getUserSkillItems = async () => {
    await SkillMapServices.getUserSkillMapList()
    .then(res => {
      if (res.success) {
        setUserSkillItems(res.data)
        
        setLoading(false)
      } else {
        setMessageError(res.message)
        setIsOpenMoDal(true)
      }
    })
    .catch(error => {
      Alert.alert(error.message)
    })
  }

  const submit = () => {
    setLoadingSubmitChallenge(true)
    console.log('DATA SUBMIT:::', not_answer, ':::', answer)
    SkillMapServices.submitChallenge(answer, not_answer)
      .then(res => {
        if (res.success) {
          setLoadingSubmitChallenge(false)
          setMessageSuccess(res.message)
          setIsSuccess(true)
        } else {
          setLoadingSubmitChallenge(false)
          setMessageSuccess(res.message)
          setIsSuccess(true)
        }
      })
      .catch(error => {
        setLoadingSubmitChallenge(false)
        setTimeout(() => {
          Alert.alert(error.message)
        }, 300)
      })
  }
  const TableCustom = useCallback(
    ({ color, headerColor, data, setData }) => (
      <Table borderStyle={BorderColors.greyBoder2} style={Gutters.smallVMargin}>
        <Row
          allowFontScaling={false}
          data={[t('classification'), t('project'), t('acquired')]}
          flexArr={[1, 4, 1]}
          height={40}
          textStyle={[Gutters.smallMargin, Fonts.textCenter, Fonts.textBold, Fonts.textWhite]}
          style={{ backgroundColor: headerColor }}
        />
        {data.map((item, index) => (
          <TableWrapper key={index} style={Layout.row}>
            <Cell
              allowFontScaling={false}
              key={index + '01'}
              data={item.name_medium}
              flex={1}
              textStyle={[Gutters.smallMargin, Fonts.textTiny, Fonts.textCenter]}
            />
            <Cell
              allowFontScaling={false}
              key={index + '02'}
              data={item.item_content}
              flex={4}
              textStyle={[Gutters.smallMargin, Fonts.textTiny]}
            />
            <Cell
              allowFontScaling={false}
              key={index + '03'}
              data={
                <View style={Layout.center}>
                  <CheckBox
                    disabled={answer.length >= limit ? (answer.includes(item.ids) ? false : true) : false}
                    value={answer.includes(item.ids)}
                    onValueChange={newValue => {
                      if (answer.length <= limit - 1) {
                        if (answer.includes(item.ids)) {
                          const masteredList = [...answer]
                          const id = masteredList.indexOf(item.ids)
                          masteredList.splice(id, 1)
                          not_answer.push(item.ids)
                          setNotAnswer(not_answer)
                          setAnswer(masteredList)
                          console.log('not_answer1::::', not_answer)
                        } else {
                          const masteredList = [...answer]
                          masteredList.push(item.ids)
                          const notIdsList = [...not_answer]
                          const id = notIdsList.indexOf(item.ids)
                          not_answer.splice(id, 1)
                          if (masteredList.length === limit) {
                            setIsLimit(true)
                          }
                          setNotAnswer(not_answer)
                          setAnswer(masteredList)
                          console.log('not_answer2::::', not_answer)
                        }
                      } else {
                        if (answer.includes(item.ids)) {
                          const masteredList = [...answer]
                          const id = masteredList.indexOf(item.ids)
                          masteredList.splice(id, 1)
                          not_answer.push(item.ids)
                          setNotAnswer(not_answer)
                          setAnswer(masteredList)
                          console.log('not_answer::::', not_answer)
                        } else {
                          setIsLimit(true)
                        }
                      }
                    }}
                  />
                </View>
              }
              flex={1}
              textStyle={[Gutters.smallMargin, Fonts.textSmall, Fonts.textCenter]}
              style={answer.includes(item.ids) ? { backgroundColor: color } : BackgroundColors.transparent}
            />
          </TableWrapper>
        ))}
      </Table>
    ),
    [answer, not_answer]
  )

  return (
    <View style={Layout.fill}>
      <Header isShowBack title={t('challenge')} rightIcon iconName={Images.skillMap} />

      <View
        style={[
          Gutters.largeHMargin,
          Layout.borderBottom,
          Gutters.smallVPadding,
          BorderColors.greyBorderBottom2,
          Gutters.smallVMargin,
        ]}>
        <Text allowFontScaling={false} style={[Fonts.textCenter, Fonts.textBold, Fonts.textSmall, Fonts.textRed1]}>
          {t('numberOfChallenge')} {count}/ {limit}
        </Text>
      </View>
      {loading ? (
        <ActivityIndicator size="large" color={Colors.grey1} />
      ) : (
        userSkillItems.length > 0 ? (
          <View style={[Layout.fill, Gutters.smallHPadding]}>
          <View>
          <SelectDropdown
              data={userSkillItems}
              defaultButtonText="スキルマップ選択"
              onSelect={(selectedItem, index) => {
                if(selectedItem.skill_sheet_id) {
                  setSelectedSkillSheetId(selectedItem.skill_sheet_id)
                  getList(selectedItem.skill_sheet_id);
                }
              }}
              buttonTextAfterSelection={(selectedItem, index) => {                     
                return selectedItem.skill_sheet?.skill_sheet_name;
              }}
              rowTextForSelection={(item, index) => {
              
                return item.skill_sheet?.skill_sheet_name;
              }}
              buttonStyle={styles.dropdownButton}
              dropdownStyle={styles.dropdown}
              buttonTextStyle={styles.dropdownButtonText}
            />
          </View>
          {selectedSkillSheetId && answerCount == 0 ? (
            <Text style={{ textAlign : 'center', marginTop: 150 }}>すべてのスキルを申請済みです </Text>            
          ) : 
          <FlatList
              showsVerticalScrollIndicator={false}
              data={fakeData}
              keyExtractor={(_, index) => index.toString()}
              extraData={{
                fakeData,
                answer,
                not_answer,
              }}
              renderItem={({ item, index }) =>
                item.medium_items.length != 0 && (
                  <>
                    <Text
                      allowFontScaling={false}
                      style={[
                        Fonts.textCenter,
                        Fonts.textBold,
                        Fonts.textSmall,
                        Gutters.largeTMargin,
                        { color: getColors(index) },
                      ]}>
                      {item.name_large}
                    </Text>

                    <TableCustom color={getSelectColors(index)} headerColor={getColors(index)} data={item.medium_items} />
                  </>
                )
              }
            />
          }
          
          <View style={Gutters.largeVMargin} />
        </View>
        ) : <Text style={{ textAlign : 'center' }}>スキルシートの登録がありません</Text>
      
      )}
      {/* </ScrollView> */}
      {userSkillItems.length > 0 && selectedSkillSheetId && answerCount > 0 && answer.length > 0 ?  (
        <TouchableOpacity
        style={[Layout.fullWidth]}
        onPress={() => {
          setIsSubmitMoDal(true)
        }}
        activeOpacity={0.9}>
        <View style={[Common.button.base, Gutters.smallMargin]}>
          <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textWhite]}>
            {t('apply')}
          </Text>
        </View>
        </TouchableOpacity>
      ) : <></>}

      {loadingSubmitChallenge && <LoadingView />}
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
      <BaseModal
        isOpen={isSubmitMoDal}
        message={primeryEvaluator ? t('msgConfirmChallenge') : t('msgConfirmChallengeNoPrimeryEvaluator')}
        onSave={() => {
          setIsSubmitMoDal(false)
          submit()
        }}
        onCancel={() => {
          setIsSubmitMoDal(false)
        }}
      />
      <BaseModal
        isNotification
        isOpen={isLimit}
        message={t('msgLimitChallengeSkills')}
        onSave={() => {
          setIsLimit(false)
        }}
        // onCancel={() => {
        //   setIsSubmitMoDal(false)
        // }}
      />
      <BaseModal
        isNotification
        isOpen={isSuccess}
        message={messageSuccess}
        onSave={() => {
          setIsSuccess(false)
          navigation.goBack()
          console.log('success register challenge')
          // navigation.navigate(ScreenName.CHALLENGE)
        }}
        // onCancel={() => {
        //   setIsSubmitMoDal(false)
        // }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  dropdown: {
    backgroundColor: '#EFEFEF',
    borderRadius: 8,
  },
  dropdownButtonText: {
    flex: 1,
    color: '#444',
    textAlign: 'center',
    fontSize: 16,
  },

  dropdownButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#FFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#444',
  },

  skillMapLabel : {
    fontSize: 16,
    marginBottom: 5
  }
});

export default ChallengeListContainer
