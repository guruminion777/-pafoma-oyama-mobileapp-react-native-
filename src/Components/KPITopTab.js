import React, { useState, useEffect, useCallback } from 'react'
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  Dimensions,
} from 'react-native'
import { useTheme } from '@/Theme'
import Header from './Header'
import { useTranslation } from 'react-i18next'
import { ShiftServices } from '@/Services/ShiftServices'
import { useDispatch } from 'react-redux'
import GetUnRead from '@/Store/News/GetUnRead'
import { useNavigation } from '@react-navigation/native'

const { width } = Dimensions.get('window')

const KPITopTab = ({ data, pageIndex }) => {
  const {
    Layout,
    Images,
    Fonts,
    Gutters,
    Common,
    Colors,
    BackgroundColors,
    BorderColors,
  } = useTheme()

  const [indexChoose, setIndexChoose] = useState(pageIndex || 0)
  const { t } = useTranslation()
  const [isKpiRead, setIsKpiRead] = useState(true)
  const [isQscRead, setIsQscRead] = useState(true)
  const navigation = useNavigation()
  const dispatch = useDispatch()

  const refresh = async () => {
    Promise.all([
      ShiftServices.getKpiRead(),
      ShiftServices.getQscRead(),
    ]).then(res => {
      if (res[0].success) {
        if(indexChoose === 0 ) {
            ShiftServices.isKpiRead().then(res => {
                setIsKpiRead(true)
            })
        } else {
          setIsKpiRead(!res[0].data.unread)
        }
        
      }
      if (res[1].success) {
        if(indexChoose === 1) {
            ShiftServices.isQscRead().then(res => {
                setIsQscRead(true)
            })
        } else {
          setIsQscRead(!res[1].data.unread)
        }
       
      }
    })

    dispatch(GetUnRead.action()) 

  }

  useEffect(() => {
    refresh()
  }, [indexChoose])

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
        refresh()
    })
    return unsubscribe
   }, [navigation])

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header
        title={t('shopData1')}
        isShowBack
        rightIcon
        iconName={Images.affiliation}
      />
      <View
        style={[
          BorderColors.greyBorderBottom2,
          Gutters.smallHMargin,
          Gutters.smallBMargin,
        ]}
      >
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={data}
          keyExtractor={(item) => item.label}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={Gutters.tinyRMargin}
              onPress={() => setIndexChoose(index)}
            >
              <View
                style={[
                  BorderColors.greyBoder2,
                  Common.navCustom,
                  Gutters.smallTMargin,
                  {
                    top: 1.5,
                    backgroundColor:
                      indexChoose == index ? Colors.grey : Colors.transparent,
                    width: width * 0.25,
                    height: 40,
                  },
                  Layout.center,
                ]}
              >
                <Text
                  allowFontScaling={false}
                  style={[
                    Fonts.textTiny,
                    Fonts.textCenter,
                    indexChoose == index ? Fonts.textWhite : null,
                  ]}
                >
                  {item.label}
                </Text>
                {item.label === 'KPI' && !isKpiRead ? (
                    <View style={[Common.redDot, BackgroundColors.red3]} />
                ) : null}
                {item.label === 'QSC' && !isQscRead ? (
                    <View style={[Common.redDot, BackgroundColors.red3]} />
                ) : null}
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
      {data[indexChoose].component}
    </View>
  )
}

KPITopTab.propTypes = {}

KPITopTab.defaultProps = {}

export default KPITopTab
