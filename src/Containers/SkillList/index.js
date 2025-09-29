/*
 * スキルマップ - スキル一覧
 */
import React, { useState, useEffect, useCallback } from 'react'
import { View, Text, Dimensions, TouchableOpacity, FlatList, ActivityIndicator, Alert, StyleSheet } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Footer, RadarLinkChart, RenderUnderLine } from '@/Components'
import { ScrollView } from 'react-native-gesture-handler'
import { useNavigation } from '@react-navigation/native'
import { SkillMapServices } from '@/Services/SkillMapServices'
import SelectDropdown from 'react-native-select-dropdown';

const { width } = Dimensions.get('window')

const SkillListContainer = () => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout, Colors, BackgroundColors, BorderColors, Images } = useTheme()
  const navigation = useNavigation()
  const styleItem = {
    ...Layout.border,
    ...Layout.fill,
    ...Common.smallBorderRadius,
    ...Gutters.smallPadding,
    ...Layout.center,
    ...Layout.shadow,
  }

  useEffect(() => {
    // getList()
    getUserSkillItems();
  }, [])

  const [loading, setLoading] = useState(true)
  const [data, setData] = useState([])
  const [dataUser, setDataUser] = useState([])
  const [skillSheetId, setSkillSheetID] = useState(null);

  const getList = useCallback(async ( skill_sheet_id ) => {
    await SkillMapServices.getSkillList( skill_sheet_id )
      .then(async res => {
        if (res.success) {
          // await Promise.all(
          //   res.data.skill_list.map(async (_, i) => {
          //     let element = res.data.skill_list[i].skill_large_item
          //     const subSkillRes = await SkillMapServices.getSkillSubList(res.data.skill_list[i].skill_large_item_id)
          //     const subSkillLength = subSkillRes.data.evaluation.length || 0
          //     const rate = Number(
          //       (res.data.skill_rate[i].total / (res.data.skill_rate[i].total_learned + subSkillLength)) * 100
          //     ).toFixed(0)

          //     let item = {
          //       id: res.data.skill_list[i].skill_large_item_id,
          //       rate1: `${res.data.skill_rate[i].total_learned + subSkillLength}項目中`,
          //       rate2: `${res.data.skill_rate[i].total}項目取得`,
          //       x: element.item_name,
          //       percent: rate + '%',
          //       y: [
          //         {
          //           [element.medium_items[0]?.item_name]: element.medium_items[0]?.skillMediumRate[0]?.rate ?? 0,
          //           [element.medium_items[1]?.item_name]: element.medium_items[1]?.skillMediumRate[0]?.rate ?? 0,
          //           [element.medium_items[2]?.item_name]: element.medium_items[2]?.skillMediumRate[0]?.rate ?? 0,
          //           [element.medium_items[3]?.item_name]: element.medium_items[3]?.skillMediumRate[0]?.rate ?? 0,
          //           [element.medium_items[4]?.item_name]: element.medium_items[4]?.skillMediumRate[0]?.rate ?? 0,
          //         },
          //       ],
          //     }
          //     data.push(item)
          //   })
          // )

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
                rate1: `${total}項目中`,
                rate2: `${totalLearned}項目取得`,
                x: skillRate.item_name,
                percent: rate + '%',
                y: yAxisData,
              }
              spiderChartData.push(item)
            }
          })

          // setData(spiderChartData.reverse())
          setData(spiderChartData)
          console.log('spiderChartData', spiderChartData)
          setLoading(false)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }, [data])

  const getUserSkillItems = async () => {
    await SkillMapServices.getSkillMapList()
    .then(res => {
      if (res.success) {
        setDataUser(res.data)
        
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
  const getName = index => {
    switch (index) {
      case 0:
        return data[0].x
      case 1:
        return data[1].x
      case 2:
        return data[2].x
      case 3:
        return data[3].x
      case 4:
        return data[4].x
      case 5:
        return data[5].x
      case 6:
        return data[6].x
      case 7:
        return data[7].x
      case 8:
        return data[8].x
      case 9:
        return data[9].x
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

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <View style={[Layout.fill, Gutters.smallHPadding]}>
        <ScrollView showsVerticalScrollIndicator={false}>
        <View style={Gutters.regularVPadding}>
          <RenderUnderLine text="スキル一覧" color={Colors.blue} image={Images.skillMap} tintColor={Colors.blue} />
        </View>
          {loading ? (
            <ActivityIndicator size="large" color={Colors.grey1} />
          ) : (
            <View>
               {dataUser.skillMaps.length > 0 ? (
                <View style={Gutters.smallBMargin}>
              
                <View style={{ marginBottom: 15 }}>  
                <SelectDropdown
                    data={dataUser.skillMaps}
                    defaultButtonText="スキルマップ選択"
                    onSelect={(selectedItem, index) => {
                      if(selectedItem.skill_sheet_id) {
                        setSkillSheetID(selectedItem.skill_sheet_id)
                        getList(selectedItem.skill_sheet_id);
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
                <FlatList
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  data={data}
                  keyExtractor={item => item.x}
                  renderItem={({ item, index }) => (
                    <TouchableOpacity
                      style={[
                        styleItem,
                        getBackgroundColors(index),
                        getBorderColors(index),
                        Gutters.smallRMargin,
                        { width: width / 3 },
                      ]}
                      onPress={() =>
                        navigation.navigate('ListHallSkills', {
                          skillSheetId: skillSheetId,
                          data: item,
                          indexColor: index,
                        })
                      }>
                      <Text
                        allowFontScaling={false}
                        style={[Fonts.textSmall, Fonts.textWhite, Fonts.textBold]}
                        numberOfLines={1}>
                        {t(item.x)}
                      </Text>
                      <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textWhite]}>
                        {item.rate1}
                      </Text>
                      <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textWhite]}>
                        {item.rate2}
                      </Text>
                    </TouchableOpacity>
                  )}
                />
              </View>
              ): <Text style={{ textAlign : 'center' }}>スキルシートの登録がありません</Text>}              
            </View>
          )}

          <View style={Gutters.regularVPadding}>
            <RenderUnderLine text="スキルマップ" color={Colors.blue} image={Images.skillMap} tintColor={Colors.blue} />
          </View>

          {data.map((item, index) => (
            <RadarLinkChart
              key={index}
              name={getName(index)}
              data={item.y}
              percent={item.percent}
              color={getColors(index)}
              skillSheetId={skillSheetId}
              item={item}
              itemindex={index}
            />
          ))}
          {/* <RadarLinkChart
            data={[
              {
                [`コミュニケ\nーション`]: 50,
                基本: 50,
                その他: 50,
                サービス: 10,
                知識: 60,
              },
            ]}
            color={Colors.icon2}
          />
          <RadarLinkChart
            data={[
              {
                [`コミュニケ\nーション`]: 50,
                基本: 50,
                その他: 50,
                サービス: 10,
                知識: 60,
              },
            ]}
            color={Colors.blue}
          />
          <RadarLinkChart
            data={[
              {
                [`コミュニケ\nーション`]: 50,
                基本: 50,
                その他: 50,
                サービス: 10,
                知識: 60,
              },
            ]}
            color={Colors.yellow}
          /> */}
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

export default SkillListContainer
