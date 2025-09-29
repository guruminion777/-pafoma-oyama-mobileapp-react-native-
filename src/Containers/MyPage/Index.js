import React, { useState, useEffect } from 'react'
import { View, Text, TouchableOpacity, ScrollView, Alert, FlatList, ActivityIndicator } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, Footer, DetailMember, RadarChart, RenderPanel, RenderUnderLine, RenderContainer } from '@/Components'
import {
  VictoryBar,
  VictoryChart,
  VictoryLine,
  VictoryTheme,
  VictoryGroup,
  VictoryAxis,
  VictoryScatter,
} from 'victory-native'
import { useNavigation } from '@react-navigation/native'
import ScreenName from '@/Navigators/Navigators'
import { CountUp } from 'use-count-up'
import Styles from '../../Theme/container/SeftAsmOverall'
import { SkillMapServices } from '../../Services/SkillMapServices'
import { PointServices } from '../../Services/PointServices'
import { SelfAssessmentService } from '../../Services/SelfAssessmentService'
import { ShiftServices } from '../../Services/ShiftServices'
import Moment from 'moment'
import { Table, TableWrapper, Row, Rows, Col } from 'react-native-table-component'
import CommentPopup from '@/Components/SelfAsessment/CommentPopup'

const MyPageContainer = () => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout, BackgroundColors, Colors, Images, BorderColors } = useTheme()
  const styles = Styles(Common, Fonts, Gutters, Layout, Images, Colors, BackgroundColors, BorderColors)
  const navigation = useNavigation()
  const [loading, setLoading] = useState(true)
  const [loadingChart, setLoadingChart] = useState(true)
  const [loadingEvaluation, setLoadingEvaluation] = useState(true)
  const [loadingKPI, setLoadingKPI] = useState(true)
  const [loadingQSC, setLoadingQSC] = useState(true)
  const [dataPoint, setDataPoint] = useState({})
  const [mypoint1, setmyPoint1] = useState(0)
  const [pointLimit, setPointLimit] = useState(0)
  const [dataRadarChart, setDataRadarChart] = useState([])
  const [viewWidth, setViewWidth] = useState(300)
  const [overallData, setOverallData] = useState()
  const [chartData, setChartData] = useState({})
  const [flexRow, setFlexRow] = useState([])
  const [dataKPI, setDataKPI] = useState([])
  const [dataQSC, setDataQSC] = useState([])
  const [dataTestKPI, setDataTestKPI] = useState([])
  const [showPopUp, setShowPopUp] = useState(false)
  const [careerupUser, setCareerupUser] = useState({})

  const handleTouchCommentBtn = index => {
    const target = overallData?.careerup_users?.[index]

    if (!target) {
      return
    }

    setCareerupUser(target)
    setShowPopUp(true)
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
        return Colors.blue
      case 4:
        return Colors.yellow
      case 5:
        return Colors.green
      case 6:
        return Colors.blue
      case 7:
        return Colors.yellow
      case 8:
        return Colors.green
      case 9:
        return Colors.blue
    }
  }
  const getName = index => {
    switch (index) {
      case 0:
        return dataRadarChart[0].x
      case 1:
        return dataRadarChart[1].x
      case 2:
        return dataRadarChart[2].x
      case 3:
        return dataRadarChart[3].x
      case 4:
        return dataRadarChart[4].x
      case 5:
        return dataRadarChart[5].x
      case 6:
        return dataRadarChart[6].x
      case 7:
        return dataRadarChart[7].x
      case 8:
        return dataRadarChart[8].x
      case 9:
        return dataRadarChart[9].x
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
        return BorderColors.blueBoder2
      case 4:
        return BorderColors.yellowBoder2
      case 5:
        return BorderColors.greenBoder2
      case 6:
        return BorderColors.blueBoder2
      case 7:
        return BorderColors.yellowBoder2
      case 8:
        return BorderColors.green7Boder2
      case 9:
        return BorderColors.blueBoder2
    }
  }
  useEffect(() => {
    getPoint()
    setTimeout(() => {
      getList()
    }, 500)
    setTimeout(() => {
      getEvaluationOverall()
      getKPI()
      getQSC()
    }, 1000)
  }, [])
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getPoint()
    })
    return unsubscribe
  }, [navigation])
  const getList = async () => {
    await SkillMapServices.getSkillList()
      .then(res => {
        if (res.success) {
          for (let i = 0; i < res.data.skill_list.length; i++) {
            let element = res.data.skill_list[i].skill_large_item
            let item = {
              id: res.data.skill_list[i].skill_large_item_id,
              rate:
                res.data.skill_rate[i].total_learned +
                '/' +
                res.data.skill_rate[i].total +
                ' (' +
                res.data.skill_rate[i].rate +
                '%)',
              percent: res.data.skill_rate[i].rate + '%',
              x: element.item_name,
              y: [
                {
                  [element.medium_items[0]?.item_name]: element.medium_items[0]?.skillMediumRate[0]?.rate ?? 0,
                  [element.medium_items[1]?.item_name]: element.medium_items[1]?.skillMediumRate[0]?.rate ?? 0,
                  [element.medium_items[2]?.item_name]: element.medium_items[2]?.skillMediumRate[0]?.rate ?? 0,
                  [element.medium_items[3]?.item_name]: element.medium_items[3]?.skillMediumRate[0]?.rate ?? 0,
                  [element.medium_items[4]?.item_name]: element.medium_items[4]?.skillMediumRate[0]?.rate ?? 0,
                },
              ],
            }
            dataRadarChart.push(item)
          }
          setDataRadarChart(dataRadarChart)
          setLoadingChart(false)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }
  const getEvaluationOverall = async () => {
    await SelfAssessmentService.getEvaluationOverall()
      .then(res => {
        if (res.success) {
          const customTickValues = []
          const customTickFormat = []
          const customThreeYearsData = []
          const customTwoYearData = []
          const customOneYearData = []
          const lineData = []
          for (let i = 0; i < res.data?.behavior_items?.length; i++) {
            customTickValues.push(i + 1)
            customTickFormat.push(res.data?.behavior_items[i].name)
            customThreeYearsData.push({
              x: i + 1,
              y: res.data?.behavior_items[i].avg_score.three_years,
            })
            customTwoYearData.push({
              x: i + 1,
              y: res.data?.behavior_items[i].avg_score.two_years,
            })
            customOneYearData.push({
              x: i + 1,
              y: res.data?.behavior_items[i].avg_score.one_year,
            })
            lineData.push({
              x: i + 1,
              y:
                (res.data?.behavior_items[i].avg_score.one_year +
                  res.data?.behavior_items[i].avg_score.two_years +
                  res.data?.behavior_items[i].avg_score.three_years) /
                3,
            })
          }

          setTimeout(() => {
            setChartData({
              customTickValues,
              customTickFormat,
              customThreeYearsData,
              customTwoYearData,
              customOneYearData,
              lineData,
            })
            setOverallData(res.data)
            setLoadingEvaluation(false)
          }, 150)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }
  const calcChartDimension = () => {
    let chartWidth
    let domainPaddingX
    const numberOfSkills = chartData?.lineData?.length
    if (numberOfSkills > 3) {
      chartWidth = viewWidth + (numberOfSkills - 3) * 100
      domainPaddingX = 60
    } else if (numberOfSkills === 3) {
      chartWidth = viewWidth
      domainPaddingX = 60
    } else {
      chartWidth = viewWidth
      domainPaddingX = 80
    }
    return { chartWidth, domainPaddingX }
  }

  const ChartBarSample = ({ fillColor, label }) => (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <View
        style={{
          width: 30,
          height: 15,
          backgroundColor: fillColor,
          marginRight: 8,
        }}></View>
      <Text allowFontScaling={false} style={[Fonts.textSmall]}>
        {label}
      </Text>
    </View>
  )

  const ChartLineSample = ({ fillColor, label }) => (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <View
        style={{
          width: 30,
          height: 2,
          backgroundColor: fillColor,
          marginRight: 8,
        }}>
        <View
          style={{
            backgroundColor: fillColor,
            width: 8,
            height: 8,
            borderRadius: 4,
            position: 'absolute',
            top: -3,
            left: 10,
          }}></View>
      </View>
      <Text allowFontScaling={false} style={[Fonts.textSmall]}>
        {label}
      </Text>
    </View>
  )

  const getPoint = async () => {
    await PointServices.getPoint()
      .then(res => {
        if (res.success) {
          setDataPoint(res.data)
          setLoading(false)
          setTimeout(() => {
            setmyPoint1(res.data.staff_info?.my_point)
          }, 50)
          setTimeout(() => {
            setPointLimit(res.data.remaining_points)
          }, 500)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const getKPI = () => {
    ShiftServices.getListKPI()
      .then(res => {
        if (res.success) {
          let dataKPI = []
          // for (let i = 0; i < res.data['data'].length; i++) {
          //   let element = res.data[i]
          //   let table1 = []
          //   let table2 = []
          //   // for (let j = 0; j < element.kpi_items.length; j++) {
          //   //   dataTestKPI.push(element.kpi_items[j])
          //   //   table1.push(element.kpi_items[j].name)
          //   //   const value = element.kpi_items[j].value
          //   //   const target = element.kpi_items[j].target
          //   //   table2.push(`${value === null ? '-' : value}/${target === null ? '-' : target}`)
          //   //   flexRow.push(40)
          //   // }
          //   // setDataTestKPI(dataTestKPI)

          //   let item = {
          //     store_name: element.store.store_name,
          //     image_path: element.store.logo,
          //     seat1: null,
          //     seat2: element.store.seats,
          //     total_point: element.total_point,
          //     A: table1,
          //     B: table2,
          //   }
          //   dataKPI.push(item)
          // }
          setDataKPI(dataKPI)
          setLoadingKPI(false)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }
  const getQSC = () => {
    ShiftServices.getListQSC()
      .then(res => {
        if (res.success) {
          let list = []
          // for (let i = 0; i < res.data.data.length; i++) {
          //   let element = res.data.data[i]

          //   // let table1 = []
          //   // let table2 = []
          //   // for (let j = 0; j < element?.evaluation_reports?.before_latest?.evaluations.length; j++) {
          //   //   let elementTable1 = element.evaluation_reports?.before_latest?.evaluations[j]

          //   //   table1.push([`${elementTable1.point ?? 0}`, `${elementTable1.percent ?? 0}%`])
          //   // }

          //   // for (let k = 0; k < element?.evaluation_reports?.latest?.evaluations.length; k++) {
          //   //   let elementTable2 = element?.evaluation_reports?.latest.evaluations[k]

            
            
          //   //   table2.push([`${elementTable2.po
          //   if (element) {
          //     let item = {
          //       id: element?.store?.id,


          //       store_name: element?.store?.store_name,
          //       image_path: element?.store?.logo,
          //       time: element?.time,
          //       seat1: null,
          //       seat2: element?.store?.seats,
          //       rank: `${element?.evaluation_reports?.latest?.summary.rank}`,
          //       // tableDataThisTime1: table1,
          //       tableDataThisTime2: [
          //         [
          //           `${element?.evaluation_reports?.before_latest?.summary.point ?? 0}`,
          //           `${element?.evaluation_reports?.before_latest?.summary.percent ?? 'ー'}${element?.evaluation_reports?.before_latest?.summary.percent ? '%' : ''}`,
          //         ],
          //       ],
          //       tableDataThisTime3: [[`${element?.evaluation_reports?.before_latest?.summary.rank ?? 'データなし'}`]],
          //       // tableDataCurrentTime1: table2,
          //       tableDataCurrentTime2: [
          //         [
          //           `${element?.evaluation_reports?.latest?.summary.point ?? 0}`,
          //           `${element?.evaluation_reports?.latest?.summary.percent ?? 'ー'}${element?.evaluation_reports?.latest?.summary.percent ? '%' : ''}`,
          //         ],
          //       ],
          //       tableDataCurrentTime3: [[`${element?.evaluation_reports?.latest?.summary?.rank ?? 'データなし'}`]],
          //     }
          //     list.push(item)
          //   }
          // }
          setDataQSC(list)
          setLoadingQSC(false)
        } else {
          setLoadingQSC(false)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }
  const Button = ({ text, onPress }) => {
    return (
      <TouchableOpacity style={Layout.fullWidth} onPress={onPress}>
        <View style={[Common.button.outline, Gutters.tinyMargin]}>
          <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBlue, Fonts.center]}>
            {text}
          </Text>
        </View>
      </TouchableOpacity>
    )
  }

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header
        isShowBack
        title={t('myPage')}
        avataIcon="https://i.stack.imgur.com/l60Hf.png"
        // iconName={Images.defaultAvatar}
      />
      <View style={[Common.body, Gutters.smallHPadding]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {loading ? (
            <ActivityIndicator size="large" color={Colors.grey1} />
          ) : (
            <View>
              <DetailMember data={dataPoint} />
              <View style={Gutters.regularVPadding}>
                <RenderUnderLine
                  text={t('myPointTitle')}
                  color={Colors.blue}
                  image={Images.point}
                  tintColor={Colors.blue}
                />
              </View>
              <View style={[Layout.center, Gutters.smallBMargin]}>
                <View style={[Gutters.smallBMargin]}>
                  <View style={[Layout.row, Layout.center]}>
                    <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textYellow, Gutters.largeRMargin]}>
                      {t('myPoint')}
                    </Text>
                    <View style={[Layout.alignItemsEnd, Layout.row, Gutters.regularLMargin]}>
                      {/* <AnimatedNumbers
                        includeComma
                        animationDuration={300}
                        animateToNumber={mypoint1 ?? 0}
                        fontStyle={[
                          Fonts.textLarge,
                          Fonts.textYellow,
                          Fonts.textBold,
                        ]}
                      /> */}
                      <Text style={[Fonts.textLarge, Fonts.textYellow, Fonts.textBold]}>
                        <CountUp isCounting end={mypoint1 ?? 0} duration={0.5} />
                      </Text>

                      <Text
                        allowFontScaling={false}
                        style={[
                          Fonts.textRegular,
                          Fonts.textYellow,
                          Fonts.textBold,
                          Layout.positionAbsolute,
                          { bottom: 5, right: -15 },
                        ]}>
                        P
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={[Gutters.smallBMargin]}>
                  <View style={[Layout.row, Layout.center]}>
                    <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textYellow, Gutters.largeRMargin]}>
                      {t('likePoint')}
                    </Text>
                    <View style={[Layout.alignItemsEnd, Layout.row, Gutters.regularLMargin]}>
                      <Text style={[Fonts.textLarge, Fonts.textYellow, Fonts.textBold]}>
                        <CountUp isCounting end={pointLimit ?? 0} duration={0.5} />
                      </Text>
                      <Text
                        allowFontScaling={false}
                        style={[
                          Fonts.textRegular,
                          Fonts.textYellow,
                          Fonts.textBold,
                          Layout.positionAbsolute,
                          { bottom: 5, right: -15 },
                        ]}>
                        P
                      </Text>
                    </View>
                  </View>
                  <View style={[Gutters.smallTMargin]}>
                    <Text allowFontScaling={false} style={[Fonts.textTiny, Fonts.textRight]}>
                      ({t('maxOfMonth')}: {dataPoint?.point_limit})
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          )}
          <View style={Gutters.largeVMargin}>
            {/* <Button
              text={t('skillList')}
              onPress={() => navigation.navigate(ScreenName.MYPOINT)}
            /> */}
            <Button
              text={t('editInfo')}
              onPress={() => {
                navigation.navigate(ScreenName.EDIT_INFO)
              }}
            />
          </View>
        </ScrollView>
      </View>
      <Footer />
      <CommentPopup showPopUp={showPopUp} setShowPopUp={setShowPopUp} careerupUser={careerupUser} />
    </View>
  )
}

export default MyPageContainer
