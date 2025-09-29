import React, { useState } from 'react'
import { View, Text, FlatList, StyleSheet } from 'react-native'
import SelectDropdown from 'react-native-select-dropdown'
import { Dimensions } from 'react-native'
import { BaseModal } from '../Components'
import { useTheme } from '@/Theme'

const TableCustom = ({ numberOfColumns, renderData, evaluateData, onSetScore, limitPoint, levelDesc, readonly }) => {
  if (limitPoint == null || (typeof limitPoint === 'string' && limitPoint.trim().length == 0)) {
    limitPoint = 10
  }
  let descObj = {}
  if (levelDesc == null || (typeof levelDesc === 'string' && levelDesc.trim().length === 0)) {
    for (let i = 1; i <= limitPoint; i++) {
      descObj[i.toString()] = ''
    }
  } else {
    descObj = typeof levelDesc === 'object' ? levelDesc : JSON.parse(levelDesc)
  }

  console.log(descObj)

  const { Fonts, Colors } = useTheme()
  const [isOpenSuccess, setIsOpenSuccess] = useState(false)
  const scoreCandidates = [
    ...Array.from(Array(limitPoint)).map((_, index) => {
      let descValue = ''
      if (Object.keys(descObj || {}).includes((index + 1).toString()) && descObj?.[index + 1] !== null) {
        descValue = descObj?.[index + 1] || descObj?.[index + 1].trim().length != 0 ? `:${descObj[index + 1]}` : ''
      }

      return (index + 1).toString().concat(descValue)
    }),
  ]
  
  return (
    <View>
      {renderData.map(datum => (
        <>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              padding: 10,
              marginBottom: 10,
              marginTop: 10,
              backgroundColor: Colors.blue,
            }}>
            <Text style={Fonts.textWhite}>{datum.name}</Text>
          </View>

          {Object.keys(datum.children).map(name => (
            <>
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: 10,
                  backgroundColor: Colors.green,
                }}>
                <Text style={Fonts.textWhite}>{name}</Text>
              </View>

              <View
                style={{
                  borderColor: Colors.grey,
                  backgroundColor: Colors.green,
                  ...styles.headerContainer,
                }}>
                <View
                  style={{
                    flex: numberOfColumns === 3 ? 60 : numberOfColumns === 4 ? 52 : 36,
                    borderColor: Colors.grey,

                    ...styles.cellWrapper,
                  }}>
                  <Text allowFontScaling={false} style={Fonts.textWhite}>
                    項目
                  </Text>
                </View>
                {numberOfColumns > 3 && (
                  <View
                    style={{
                      flex: 16,
                      borderColor: Colors.grey,
                      ...styles.cellWrapper,
                    }}>
                    <Text allowFontScaling={false} style={Fonts.textWhite}>
                      自己評価
                    </Text>
                  </View>
                )}
                {numberOfColumns > 4 && (
                  <View
                    style={{
                      flex: 16,
                      borderColor: Colors.grey,
                      ...styles.cellWrapper,
                    }}>
                    <Text allowFontScaling={false} style={Fonts.textWhite}>
                      一次評価
                    </Text>
                  </View>
                )}

                <View
                  style={{
                    flex: numberOfColumns === 3 ? 20 : 16,
                    ...styles.lastCellWrapper,
                  }}>
                  <Text allowFontScaling={false} style={Fonts.textWhite}>
                    {numberOfColumns === 3 ? '評点' : numberOfColumns === 4 ? '一次評価' : '二次評価'}
                  </Text>
                </View>
              </View>
              {
                datum.children[name].map((item)=> 
                  <View
                    style={{
                      borderColor: Colors.grey,
                      ...styles.rowContainer,
                    }}>
                    <View
                      style={{
                        flex: numberOfColumns === 3 ? 60 : numberOfColumns === 4 ? 52 : 36,
                        borderColor: Colors.grey,
                        borderRightWidth: 1,
                        justifyContent: 'center',
                        padding: 5,
                      }}>
                      <Text allowFontScaling={false} style={{ ...Fonts.textTiny, textAlign: 'left' }}>
                        {item.name}
                      </Text>
                    </View>
                    {numberOfColumns > 3 && (
                      <View
                        style={{
                          flex: 16,
                          borderColor: Colors.grey,
                          ...styles.cellWrapper,
                        }}>
                        <Text
                          allowFontScaling={false}
                          style={{
                            fontSize: 14,
                            color: Colors.text,
                            textAlign: 'center',
                          }}>
                          {item.evaluation.self_score == '0' ? '-' : item.evaluation.self_score}
                        </Text>
                      </View>
                    )}
                    {numberOfColumns > 4 && (
                      <View
                        style={{
                          flex: 16,
                          borderColor: Colors.grey,
                          ...styles.cellWrapper,
                        }}>
                        <Text
                          allowFontScaling={false}
                          style={{
                            fontSize: 14,
                            color: Colors.text,
                            textAlign: 'center',
                          }}>
                          {item.evaluation.first_approver_score == '0' ? '-' : item.evaluation.first_approver_score}
                        </Text>
                      </View>
                    )}
                    <View
                      style={{
                        flex: numberOfColumns === 3 ? 20 : 16,
                        ...styles.lastCellWrapper,
                      }}>
                      {readonly ? (
                        <Text>{item.evaluation.id && item.evaluation.second_approver_score != '0' ? item.evaluation.second_approver_score : '-'}</Text>
                      ) : (
                        <SelectDropdown
                          allowFontScaling={false}
                          buttonTextAfterSelection={(selectedItem, index) => index + 1}
                          defaultValueByIndex={[...evaluateData].find(evItem => evItem.id === item.id).score ? [...evaluateData].find(evItem => evItem.id === item.id).score - 1 : 0}
                          onSelect={(selectedItem, index) => {
                            const evaluationsList = [...evaluateData]
                            evaluationsList.find(evaluationItem => evaluationItem.id === item.id).score = index + 1
                            onSetScore(evaluationsList)
                          }}
                          renderCustomizedRowChild={(item, index) => {
                            return (
                              <View style={{ flexDirection: "row"}}>
                                <Text style={{ 
                                  textAlign: 'left',
                                  fontSize: 14,
                                  color: Colors.text,
                                  paddingHorizontal: 10}}>{ item }</Text>
                              </View>
                            );
                          }}
                          buttonStyle={{
                            fontSize: 18,
                            width: 60,
                            color: Colors.text,
                            textAlign: 'center',
                            backgroundColor: '#eee',
                            borderWidth: 1,
                            borderColor: 'gray',
                            borderRadius: 4,
                            position: 'relative',
                          }}
                          dropdownStyle={{
                            position: 'absolute',
                            width: '80%',
                            left: Dimensions.get('window').width / 10,
                          }}
                          rowStyle={{
                            height: 50,
                          }}
                          data={scoreCandidates}
                        />
                      )}
                    </View>
                  </View>
                )
              }
            </>
          ))}
        </>
      ))}

      <BaseModal
        isNotification
        isOpen={isOpenSuccess}
        message={'点数の形式は無効です。'}
        onSave={() => {
          setIsOpenSuccess(false)
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    height: 40,
    borderWidth: 1,
  },
  cellWrapper: {
    borderRightWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 5,
  },
  lastCellWrapper: {
    // backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 5,
  },
  rowContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
  },
})

export default TableCustom
