/*
 * QSC詳細
 */
import React, { useState, useEffect, useCallback } from 'react'
import moment from 'moment'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { RenderPanel, Header, Footer } from '@/Components'
import { ShiftServices } from '@/Services/ShiftServices'
import { View, ScrollView, Alert, ActivityIndicator, Text, Dimensions } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import { SimpleWithImageModal } from '../../Components'
import { Config } from '@/Config'

const Detail1Container = ({ route }) => {
  const [loading, setLoading] = useState(true)
  const [store, setStore] = useState({})
  const [qscDate, setQscDate] = useState({})
  const [data, setData] = useState([])
  const [checked, setCheck] = useState([])
  const [qscInfo, setQscInfo] = useState()
  const [qscScore, setQscScore] = useState(0)
  const [qscPointDesc, setQscPointDesc] = useState([])
  const [qscComment, setQscComment] = useState('')
  const [qscImage, setQscImage] = useState('')
  const [showPopUp, setShowPopUp] = useState(false)

  useEffect(() => {
    getQSCDetail()
  }, [getQSCDetail])

  const handleTouchCommentBtn = (comment, image) => {
    if (!comment && !image) {
      return
    }

    setShowPopUp(true)
    setQscComment(comment)
    setQscImage(image)
  }

  const getQSCDetail = useCallback(() => {
    ShiftServices.getListQSCDetail(route.params.storeId, route.params.before, route.params.qscCheckId)
      .then(res => {
        if (res.success) {
          const qscItemsStores = res.data.qsc_items_stores || []

          if (qscItemsStores[0]) {
            setQscInfo(qscItemsStores[0])
          }
          
          setQscScore(res.data.score || 0)
          setQscDate(res.data.qsc_date || '')
          let tmpStore = {
            id: res.data.id,
            name: res.data.store_name,
            seat1: null,
            seat2: res.data.seats,
            image_path: Config.IMAGE_URL + res.data.brand_logo,
          }
          setStore(tmpStore)
          if (res.data.point_desc == null || (typeof res.data.point_desc === 'string' && res.data.point_desc.trim().length === 0)) {
            setQscPointDesc([])
          } else {
            setQscPointDesc(JSON.parse(res.data.point_desc))
          }
          
          for (let i = 0; i < qscItemsStores.length; i++) {
            let qsc_items_store = qscItemsStores[i]
            const evaluations = qsc_items_store?.qsc_evaluation || []

            for (let j = 0; j < evaluations.length; j++) {
              let element = evaluations[j]

              // 初回はポイント表示させない
              // element.point = qsc_items_store.times === 1 ? '-' : element.point
              data.push(element)
            }
          }
          console.log(qscPointDesc)
          setCheck(checked)
          setData(data)
          setLoading(false)
          setShowPopUp(false)
        } else {
          console.log(res.success)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }, [checked, data, route.params.before, route.params.storeId])

  const { t } = useTranslation()
  const { width } = Dimensions.get('window')
  const { Common, BackgroundColors, Fonts, BorderColors, Gutters, Colors, Images, Layout } = useTheme()

  const QSCDetailList = ({ data }) => (
    <View style={[Layout.col, Gutters.tinyHPadding, { flex: 1 } ]}>
      {data.map((item, index) => (
        <View key={index} style={[Layout.col, { padding: 10 }]}>
          {(index > 0 && data[index - 1]?.parent_qsc_item?.large_item_name == item.parent_qsc_item?.large_item_name) ? (null) : (
            <Text
              allowFontScaling={false}
              style={[Gutters.smallPadding, Fonts.textLeft, Fonts.textRegular, Fonts.textBold, Fonts.textWhite, BackgroundColors.yellow]}
            >{item.parent_qsc_item?.large_item_name}</Text>
          )}
          <View key={index} style={[Layout.col, Gutters.smallHPadding]}>            
            {(index > 0 && data[index - 1]?.parent_qsc_item?.medium_item_name == item.parent_qsc_item?.medium_item_name) ? (null) : (
              <Text
                allowFontScaling={false}
                style={[Gutters.smallPadding, Gutters.tinyLPadding, Gutters.tinyBPadding, Fonts.textLeft, Fonts.textRegular, Fonts.textBold, BackgroundColors.white, Layout.borderBottom, BorderColors.yellowBorderBottom2]}
              >{item.parent_qsc_item?.medium_item_name}</Text>
            )}
            <Text
              allowFontScaling={false}
              style={[Layout.fullWidth, Gutters.smallPadding, Gutters.tinyBPadding, Fonts.textRegular ]}
              >{item.parent_qsc_item?.item_content}</Text>
            <View key={index} style={[Layout.row, Layout.rowHCenter, Layout.textLeft, Gutters.smallPadding ]}>
              <Text
                allowFontScaling={false}
                style={[Fonts.titleTiny, Fonts.textBold, item.point != 1 ? Fonts.textYellow : Fonts.textBlue ]}
              >{`${item.point}点`}</Text>
              { Object.keys(qscPointDesc).length > 0 && Object.keys(qscPointDesc).length >= item.point ?
                <Text
                  allowFontScaling={false}
                  style={[Gutters.smallLMargin, Fonts.textSmall, Fonts.textBold, item.point != 1 ? Fonts.textYellow : Fonts.textBlue, { width: width * 0.8 }]}
                > {qscPointDesc[item.point]}</Text>
                : null }
            </View>
            { item.comment ||  item.image_path ?
              <TouchableOpacity onPress={() => handleTouchCommentBtn(item.comment, item.image_path)}
                style={[
                  Layout.row,
                  Gutters.smallVPadding,
                  Gutters.regularHPadding,
                  BorderColors.blueBoder2,
                  Common.smallBorderRadius,
                  BackgroundColors.white,
                  Layout.justifyContentBetween
                ]}>
                <Text
                  allowFontScaling={false}
                  style={Fonts.textSmall}
                >コメント・画像を表示する</Text>
                <FontAwesome name="comment" style={[Fonts.textRegular, Fonts.textBlue]} />
              </TouchableOpacity>
              : null }
          </View>
        </View>
      ))}
    </View>
  ) 

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header isShowBack title={t('QSCdetail')} rightIcon iconName={Images.affiliation} />

      <ScrollView showsVerticalScrollIndicator={false}>
        {loading ? (
          <ActivityIndicator size="large" color={Colors.grey1} />
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            horizontal={false}
            vertical={true}
            showsHorizontalScrollIndicator={false}
          >
            <View>
              <RenderPanel textTitle={store.name} seat1={store.seat1} image={store.image_path} />
              {!!qscInfo && (
                <View style={{ padding: 10 }}>
                  <Text>点数: {qscScore}</Text>
                  <Text>実施日: { qscDate ? moment(qscDate).format('YYYY年MM月DD日') : null }</Text>
                </View>
              )}
              <QSCDetailList
                data={data}
                setData={setData}
              />
            </View>
          </ScrollView>
        )}
      </ScrollView>
      <Footer />
      <SimpleWithImageModal
        showPopUp={ showPopUp }
        setShowPopUp={ setShowPopUp }
        title='評価コメント'
        message={ qscComment }
        image={ qscImage }
      />
    </View>
  )
}

export default Detail1Container
