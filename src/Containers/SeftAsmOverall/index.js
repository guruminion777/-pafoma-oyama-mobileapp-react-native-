/*
 * キャリアアップ - 評点
 */
import React, { useState, useEffect } from 'react'
import { View, Alert, Text, TouchableOpacity, ActivityIndicator } from 'react-native'

import {
  VictoryBar,
  VictoryChart,
  VictoryLine,
  VictoryTheme,
  VictoryGroup,
  VictoryAxis,
  VictoryScatter,
} from 'victory-native'

import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { DetailMember, Footer, RenderUnderLine, TableCustom } from '@/Components'
import CommentPopup from '@/Components/SelfAsessment/CommentPopup'
import { ScrollView } from 'react-native-gesture-handler'
import Styles from '../../Theme/container/SeftAsmOverall'
import { SelfAssessmentService } from '@/Services/SelfAssessmentService'

const SeftAsmOverallContainer = () => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout, Images, Colors, BackgroundColors, BorderColors } = useTheme()
  const styles = Styles(Common, Fonts, Gutters, Layout, Images, Colors, BackgroundColors, BorderColors)

  const [loading, setLoading] = useState(true)
  const [viewWidth, setViewWidth] = useState(300)
  const [overallData, setOverallData] = useState()
  const [chartData, setChartData] = useState({})
  const [showPopUp, setShowPopUp] = useState(false)
  const [modalColor, setModalColor] = useState(Colors.blue)
  const [careerupUser, setCareerupUser] = useState({})
  const [tableData, setTableData] = useState([])
  const [limitPoint, setLimitPoint] = useState(10)
  const [evaluations, setEvaluations] = useState([])
  const [eventTitle, setEventTitle] = useState([])
  const [selectIndex, setSelectIndex] =  useState(0)

  useEffect(() => {
    getEvaluationOverall()
    // getEvaluationDetail()
  }, [])

  const handleTouchCommentBtn = (index, color) => {
    const target = overallData?.careerup_users?.[index]

    if (!target) {
      return
    }

    getEvaluationDetail2(target, index, color)
  }

  const getEvaluationDetail2 = async (target, index, color) => {
    const data = {
        flag: 1,
        event_id: target.careerup_events_id,
      }
    await SelfAssessmentService.getStaffAssessmentEvaluationDetailEvent(data)
      .then(res => {
        console.log(res)
        if (res.success) {
          const evaluationsData = []
          for (let i = 0; i < res.data?.items.length; i++) {
            const dataItem = res.data?.items[i]
            for (let j = 0; j < dataItem.children.length; j++) {
              const evaluationItemData = {
                id: dataItem.children[j].id,
                ev_id: dataItem.children[j].evaluation.id,
                score: dataItem.children[j].evaluation.self_score,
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
          setLimitPoint(res.data.behavior_level_max)
          setEventTitle(res.data.careerup_event_title)
          
          setCareerupUser(target)
          setShowPopUp(true)
          setModalColor(color)
          setSelectIndex(index)
        } else {
            Alert.alert(
                '',
                res.message,
                [
                  { text: 'OK' }
                ]
              );
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
    setLoading(false)
  }

  const getEvaluationDetail = async (eventId) => {
    const data = {
        flag: 1,
        event_id: eventId,
      }
    await SelfAssessmentService.getStaffAssessmentEvaluationDetailEvent(data)
      .then(res => {
        console.log(res)
        if (res.success) {
          const evaluationsData = []
          for (let i = 0; i < res.data?.items.length; i++) {
            const dataItem = res.data?.items[i]
            for (let j = 0; j < dataItem.children.length; j++) {
              const evaluationItemData = {
                id: dataItem.children[j].id,
                ev_id: dataItem.children[j].evaluation.id,
                score: dataItem.children[j].evaluation.self_score,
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
          setLimitPoint(res.data.behavior_level_max)
          setEventTitle(res.data.careerup_event_title)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
    setLoading(false)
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
            const userTarget = overallData?.careerup_users?.[0]
            if(userTarget) {
                getEvaluationDetail(res.data.careerup_users?.[0].careerup_events_id)
            }
            setChartData({
              customTickValues,
              customTickFormat,
              customThreeYearsData,
              customTwoYearData,
              customOneYearData,
              lineData,
            })
            setOverallData(res.data)
            setLoading(false)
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
        }}
      />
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
          }}
        />
      </View>
      <Text allowFontScaling={false} style={[Fonts.textSmall]}>
        {label}
      </Text>
    </View>
  )

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <View style={[Common.body, Gutters.smallHPadding]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {loading ? (
            <ActivityIndicator size="large" color={Colors.grey1} />
          ) : (
            <View style={Gutters.largeBPadding}>
              <DetailMember data={overallData} />
              <View style={Gutters.regularVPadding}>
                <RenderUnderLine
                  text={t('evaluation')}
                  color={Colors.blue}
                  image={Images.selfAssessment}
                  tintColor={Colors.blue}
                />
              </View>

              <View>
                <View style={[Layout.row]}>
                  <TouchableOpacity
                    onPress={() => handleTouchCommentBtn(3, Colors.pink)}
                    style={[styles.totalWrapper, selectIndex == 3 ? BorderColors.yellowBoder4 : BorderColors.blueBoder2]}>
                    <View style={[styles.totalTitleWrapper, BackgroundColors.pink]}>
                      <Text allowFontScaling={false} style={[Fonts.textSmall]}>
                        3回前
                      </Text>
                    </View>
                    <View style={styles.totalPointWrapper}>
                      <Text allowFontScaling={false} style={[Fonts.textSmall]}>
                        {overallData?.total_points?.four_years || '-'}
                      </Text>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => handleTouchCommentBtn(2, Colors.green)}
                    style={[styles.totalWrapper, selectIndex == 2 ? BorderColors.yellowBoder4 : BorderColors.blueBoder2]}>
                    <View style={[styles.totalTitleWrapper, BackgroundColors.green]}>
                      <Text allowFontScaling={false} style={[Fonts.textSmall]}>
                        前々回
                      </Text>
                    </View>
                    <View style={styles.totalPointWrapper}>
                      <Text allowFontScaling={false} style={[Fonts.textSmall]}>
                        {overallData?.total_points?.three_years || '-'}
                      </Text>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => handleTouchCommentBtn(1, Colors.blue)}
                    style={[styles.totalWrapper, selectIndex == 1 ? BorderColors.yellowBoder4 : BorderColors.blueBoder2]}>
                    <View style={styles.totalTitleWrapper}>
                      <Text allowFontScaling={false} style={[Fonts.textSmall]}>
                        前回
                      </Text>
                    </View>
                    <View style={styles.totalPointWrapper}>
                      <Text allowFontScaling={false} style={[Fonts.textSmall]}>
                        {overallData?.total_points?.two_years || '-'}
                      </Text>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => handleTouchCommentBtn(0, Colors.yellow)}
                    style={[styles.totalWrapper, selectIndex == 0 ? BorderColors.yellowBoder4 : BorderColors.blueBoder2]}>
                    <View style={[styles.totalTitleLastWrapper, BackgroundColors.yellow]}>
                      <Text allowFontScaling={false} style={[Fonts.textSmall]}>
                        今回
                      </Text>
                    </View>
                    <View style={styles.totalPointLastWrapper}>
                      <Text allowFontScaling={false} style={[Fonts.textSmall]}>
                        {overallData?.total_points?.one_year || '-'}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
                {/* {overallData?.behavior_items?.length > 0 && (
                  <View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={Gutters.regularVMargin}>
                      <VictoryChart
                        height={250}
                        width={calcChartDimension().chartWidth}
                        theme={VictoryTheme.material}
                        domainPadding={{
                          x: calcChartDimension().domainPaddingX,
                          y: 20,
                        }}
                        padding={{ top: 0, bottom: 25 }}>
                        <VictoryAxis
                          tickValues={chartData.customTickValues}
                          tickFormat={chartData.customTickFormat}
                          style={{
                            grid: { stroke: 'transparent' },
                            axisLabel: { fill: 'none' },
                            tickLabels: {
                              ...Fonts.textSmall,
                              padding: 5,
                            },
                            ticks: { stroke: 'transparent' },
                          }}
                          animate={{
                            duration: 2000,
                            easing: 'bounce',
                          }}
                        />
                        <VictoryAxis
                          dependentAxis
                          style={{
                            grid: { stroke: Colors.grey, strokeWidth: 1 },
                            tickLabels: { fill: 'none' },
                            axis: { stroke: 'transparent' },
                            ticks: { stroke: 'transparent' },
                          }}
                          animate={{
                            duration: 2000,
                            easing: 'bounce',
                          }}
                        />
                        <VictoryGroup offset={22}>
                          <VictoryBar
                            animate={{
                              duration: 0,
                              onLoad: { duration: 2000 },
                            }}
                            style={{ data: { fill: Colors.green } }}
                            barWidth={20}
                            data={chartData.customThreeYearsData}
                          />
                          <VictoryBar
                            animate={{
                              duration: 0,
                              onLoad: { duration: 2000 },
                            }}
                            barWidth={20}
                            style={{ data: { fill: Colors.blue } }}
                            data={chartData.customTwoYearData}
                          />
                          <VictoryBar
                            animate={{
                              duration: 0,
                              onLoad: { duration: 2000 },
                            }}
                            barWidth={20}
                            style={{ data: { fill: Colors.yellow } }}
                            data={chartData.customOneYearData}
                          />
                        </VictoryGroup>
                        <VictoryLine
                          animate={{
                            duration: 1000,
                            onLoad: { duration: 1000 },
                          }}
                          data={chartData.lineData}
                          style={{
                            data: {
                              stroke: 'orange',
                              position: 'absolute',
                            },
                            parent: { border: '1px solid #ccc' },
                          }}
                        />
                        <VictoryScatter
                          size={4}
                          symbol="point"
                          style={{
                            data: { fill: 'orange' },
                          }}
                          data={chartData.lineData}
                        />
                      </VictoryChart>
                    </ScrollView>
                    <View style={styles.chartNoteWrapper}>
                      <ChartBarSample fillColor={Colors.green} label={t('twoTimesBefore')} />
                      <ChartBarSample fillColor={Colors.blue} label={t('lastTime')} />
                      <ChartBarSample fillColor={Colors.yellow} label={t('currentTime')} />
                      <ChartLineSample fillColor="orange" label="3回平均" />
                    </View>
                  </View>
                )} */}
              </View>
            </View>
          )}

          <View style={[Layout.fill, Gutters.smallHPadding, { marginBottom: 60 }]}>
            {eventTitle != '' ? (
              <View style={[Layout.center, { marginBottom: 10 }]}>
                <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textBold,]}>
                  {eventTitle}
                </Text>
              </View>
            ) : null }
            <TableCustom
              numberOfColumns={5}
              renderData={tableData}
              evaluateData={evaluations}
              onSetScore={setEvaluations}
              limitPoint={limitPoint}
              readonly={true}
            />
          </View>
        </ScrollView>
      </View>
      <Footer />
      <CommentPopup
        showPopUp={showPopUp}
        setShowPopUp={setShowPopUp}
        careerupUser={careerupUser}
        modalColor={modalColor}
      />
    </View>
  )
}

export default SeftAsmOverallContainer
