/*
 * スキルマップ - 達成率
 */
import React, { useState, useEffect, useCallback } from 'react'
import { View, Text, ActivityIndicator, Dimensions, FlatList, Alert, StyleSheet} from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { DetailMember, Footer, RenderUnderLine, RadarChart } from '../../Components'
import { ScrollView } from 'react-native-gesture-handler'
import { SkillMapServices } from '../../Services/SkillMapServices'
import * as Progress from 'react-native-progress'
import DashedLine from 'react-native-dashed-line'
import SelectDropdown from 'react-native-select-dropdown';

const { height, width } = Dimensions.get('window')

const SkillChartContainer = () => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout, Images, Colors, BackgroundColors, BorderColors } = useTheme()
  const [dataSpiderChart, setDataSpiderChart] = useState([])
  
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [dataUser, setDataUser] = useState({})
  const [dataRate, setDataRate] = useState([])
  const [selectedSkillMap, setSelectedSkillMap] = useState([])

  useEffect(() => {
    // getDataSpiderChart()
    getPoint();
  }, [getPoint])

  const getPoint = useCallback(() => {
    SkillMapServices.getUser()
      .then(res => {
        if (res.success) {
          setDataUser(res.data)
          setLoading(false)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })    
  }, []);

  const getSkillSheetRate = useCallback((skill_sheet_id) => {
    SkillMapServices.getRate(skill_sheet_id)
      .then(res => {
        if (res.success) {
          setTimeout(() => {
            setData(res.data.skill_rate)
          }, 100)
          let rate = []
          for (let i = 0; i < res.data.skill_rate.length; i++) {
            rate.push(parseInt(res.data.skill_rate[i].rate, 10) / 100)
          }
          setTimeout(() => {
            setDataRate(rate.reverse())
          }, 2000)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  })

  const getDataSpiderChart = useCallback((skill_sheet_id) => {
    SkillMapServices.getSkillList(skill_sheet_id)
      .then(async res => {
        if (res.success) {
          let spiderChartData = []
          res.data.skill_rate.map((skillRate, i) => {
            const rate = skillRate.rate
            const totalLearned = skillRate.total_learned
            const total = skillRate.total

            const subSkill = res.data.skill_list.find(
              item => item.id === skillRate.id
            )

            if (subSkill) {
              let yAxisData = [{}]
              const maxIdx =
                subSkill.medium_items.length > 5
                  ? subSkill.medium_items.length < 11
                    ? subSkill.medium_items.length
                    : 10
                  : 5

              for (let idx = 0; idx < maxIdx; idx++) {
                if (subSkill.medium_items.length > idx) {
                  yAxisData[0][subSkill.medium_items[idx].item_name] =
                    subSkill.medium_items[idx]?.skillMediumRate[0]?.rate || 0
                } else {
                  yAxisData[0][' '.repeat(idx)] = 0
                }
              }
              let item = {
                id: skillRate.id,
                rate: totalLearned + '/' + total + ' (' + rate + '%)',
                x: skillRate.item_name,
                percent: rate + '%',
                y: yAxisData,
              }
              spiderChartData.push(item)
            }
          })
          // console.log('dataSpiderChart:', spiderChartData.reverse());
          // setDataSpiderChart(spiderChartData.reverse())
          setDataSpiderChart(spiderChartData)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }, [dataSpiderChart])

  const getBackgroundColors = useCallback(
    index => {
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
    },
    [BackgroundColors.blue, BackgroundColors.brown, BackgroundColors.green, BackgroundColors.yellow]
  )
  const getChartBarColors = useCallback(
    index => {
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
    },
    [Colors.blue, Colors.brown, Colors.green, Colors.yellow]
  )

  const getBorderColors = useCallback(
    index => {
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
    },
    [BorderColors.blueBoder2, BorderColors.brownBoder2, BorderColors.greenBoder2, BorderColors.yellowBoder2]
  )

  const getName = useCallback(
    index => {
      switch (index) {
        case 0:
          return dataSpiderChart[0].x
        case 1:
          return dataSpiderChart[1].x
        case 2:
          return dataSpiderChart[2].x
        case 3:
          return dataSpiderChart[3].x
        case 4:
          return dataSpiderChart[4].x
        case 5:
          return dataSpiderChart[5].x
        case 6:
          return dataSpiderChart[6].x
        case 7:
          return dataSpiderChart[7].x
        case 8:
          return dataSpiderChart[8].x
        case 9:
          return dataSpiderChart[9].x
      }
    },
    [dataSpiderChart]
  )

  const getColors = useCallback(
    index => {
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
    },
    [Colors.blue, Colors.brown, Colors.green, Colors.yellow]
  )

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <View style={[Common.body, Gutters.smallHPadding]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {loading ? (
            <View style={[Layout.fill, Layout.center]}>
              <ActivityIndicator size="large" color={Colors.grey1} />
            </View>
          ) : (
            <View>
              <DetailMember data={dataUser} />
              <View style={Gutters.regularVPadding}>
                <RenderUnderLine
                  text={t('achievementRate')}
                  color={Colors.blue}
                  image={Images.skillMap}
                  tintColor={Colors.blue}
                />
              </View>

              {dataUser.skillMaps.length ? (               
                <View>
                <View style={{ flex: 1}}>
                  <Text style={{ marginBottom: 5 }}>  スキルマップ選択：</Text>
                  <SelectDropdown
                    data={dataUser.skillMaps}
                    defaultButtonText="スキルマップ選択"
                    onSelect={(selectedItem, index) => {
                      if(selectedItem.skill_sheet_id) {
                        getSkillSheetRate(selectedItem.skill_sheet_id);
                        getDataSpiderChart(selectedItem.skill_sheet_id);
                      }
                    }}
                    buttonTextAfterSelection={(selectedItem, index) => {  
                      return selectedItem.prefix + selectedItem.skill_sheet?.skill_sheet_name;
                    }}
                    rowTextForSelection={(item, index) => {
                      return item.prefix + item.skill_sheet?.skill_sheet_name;
                    }}
                    buttonStyle={styles.dropdownButton}
                    dropdownStyle={styles.dropdown}
                    buttonTextStyle={styles.dropdownButtonText}
                  />
                </View>
                {data.length > 0 ? (
                  <View style={[Layout.mt10]}>
                    <FlatList
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      data={data}
                      keyExtractor={item => item?.item_name}
                      renderItem={({ item, index }) => (
                        <View
                          style={[Layout.border, Common.smallBorderRadius, getBorderColors(index), Gutters.smallRMargin]}>
                          <View
                            style={[
                              Gutters.smallPadding,
                              Layout.center,
                              Common.navCustom,
                              getBackgroundColors(index),
                              { width: width / 3 },
                            ]}>
                            <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textWhite]}>
                              {t(item.item_name)}
                            </Text>
                          </View>
                          <View style={[Layout.fullWidth, Layout.center, Gutters.regularPadding]}>
                            <Text allowFontScaling={false}>{item.rate}%</Text>
                          </View>
                        </View>
                      )}
                    />
                      <View style={{ height: 20 }} />
                      {dataSpiderChart.map((item, index) => (
                        <RadarChart
                          key={index}
                          name={getName(index)}
                          data={item.y}
                          percent={item.percent}
                          color={getColors(index)}
                        />
                      ))}
                  </View>
                ) : (
                  <View style={[Layout.fill, Layout.center, Layout.mt10]}>
                    <Text
                      style={{
                        paddingHorizontal: 50,
                        textAlign: 'center',
                        fontWeight: 'bold',
                        paddingVertical: 20,
                        backgroundColor: '#EEEEEE',
                      }}>
                      -{t('skillnotset')}-
                    </Text>
                  </View>
                )}    
                </View>
              ) : <Text style={{ textAlign : 'center' }}>スキルシートの登録がありません</Text>}       
                       
            </View>
          )}
        </ScrollView>
      </View>
      <Footer />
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

export default SkillChartContainer
