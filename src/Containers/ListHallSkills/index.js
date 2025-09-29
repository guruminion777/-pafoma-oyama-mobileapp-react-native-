import React, { useState, useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { View, ActivityIndicator, Alert, Text } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, RadarChart, BaseModal, Footer } from '../../Components'
import { ScrollView } from 'react-native-gesture-handler'
import { SkillMapServices } from '@/Services/SkillMapServices'
import { Table, TableWrapper, Row, Cell } from 'react-native-table-component'

const ListHallSkillsContainer = ({ route }) => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout, Images, Colors, BackgroundColors, BorderColors } = useTheme()
  const [id, setId] = useState(route.params.data.id)
  const [skillSheetId, setSkillSheetID] = useState(route.params.skillSheetId)
  const [indexColor, setIndexColor] = useState(route.params.indexColor)

  const [name, setName] = useState(route.params.data.x)
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [messageError, setMessageError] = useState()
  const [isOpenMoDal, setIsOpenMoDal] = useState(false)

  useEffect(() => {
    getList()
  }, [getList])

  const getList = useCallback(async () => {
    await SkillMapServices.getSkillSubList(id, skillSheetId)
      .then(res => {
        data.item = [];
        if (res.success) {
          for (let i = 0; i < res.data.skill_items.length; i++) {
            let element = res.data.skill_items[i]
            var item = []; 
            if(element.skill_evaluations.length > 0) {
              item = [
                element.medium_item?.item_name,
                element?.item_content,
                element.skill_evaluations[0]?.is_mastered == 1 && element.skill_evaluations[0]?.is_approved == 1 ? '〇' : 'ー',
              ]  
            } else {
              item = [
                element.medium_item?.item_name,
                element?.item_content,
                 'ー'
              ]
            }           
            data.push(item)
          }
          setData(data)
          setLoading(false)
        } else {
          setMessageError(res.message)
          setIsOpenMoDal(true)
        }
      })
      .catch(error => {
        // Alert.alert(error.message)
        setMessageError(error.message)
        setIsOpenMoDal(true)
      })
  }, [data, id])

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header isShowBack title={`${name}${t('hallSkills')}`} rightIcon iconName={Images.skillMap} />
      <ScrollView showsVerticalScrollIndicator={false} style={Gutters.smallTMargin}>
        {loading ? (
          <ActivityIndicator size="large" color={Colors.grey1} />
        ) : (
          <View style={[Layout.fill, Gutters.smallHPadding]}>
            {/* <Text style={[Layout.fullWidth, Fonts.textCenter, Fonts.textSmall, Fonts.textBold]}>
              達成率 {route.params.data.rate}
            </Text> */}
            <Table borderStyle={BorderColors.greyBoder2}>
              <Row
                allowFontScaling={false}
                data={[t('classification'), t('project'), t('acquired')]}
                flexArr={[1, 4, 1]}
                height={40}
                textStyle={[Gutters.smallMargin, Fonts.textCenter, Fonts.textWhite]}
                style={
                  indexColor === 0 || indexColor === 4 || indexColor == 8
                    ? BackgroundColors.blue
                    : indexColor == 1 || indexColor == 5 || indexColor == 9
                    ? BackgroundColors.yellow
                    : indexColor == 2 || indexColor == 6
                    ? BackgroundColors.green
                    : BackgroundColors.brown
                }
              />
              {data.map((rowData, index) => (
                <TableWrapper key={index} style={Layout.row}>
                  {rowData.map((cellData, cellIndex) => (
                    <Cell
                      allowFontScaling={false}
                      key={cellIndex}
                      data={cellData}
                      flex={cellIndex == 1 ? 4 : 1}
                      textStyle={[
                        Gutters.smallMargin,
                        cellIndex != 2 ? Fonts.textTiny : Fonts.textSmall,
                        cellIndex != 1 ? Fonts.textCenter : null,
                      ]}
                      style={
                        rowData[2] === '〇'
                          ? indexColor == 0 || indexColor == 4 || indexColor == 8
                            ? BackgroundColors.blue2
                            : indexColor == 1 || indexColor == 5 || indexColor == 9
                            ? BackgroundColors.yellow1
                            : indexColor == 2 || indexColor == 6
                            ? BackgroundColors.green2
                            : BackgroundColors.brown1
                          : BackgroundColors.transparent
                      }
                    />
                  ))}
                </TableWrapper>
              ))}
            </Table>
          </View>
        )}
      </ScrollView>
      <Footer />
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
    </View>
  )
}

export default ListHallSkillsContainer
