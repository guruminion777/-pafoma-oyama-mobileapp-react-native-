import React from 'react'
import { View, Image, Dimensions, Text, TouchableOpacity } from 'react-native'
import { useTheme } from '@/Theme'
import AntDesign from 'react-native-vector-icons/AntDesign'
import { useTranslation } from 'react-i18next'
import { useNavigation } from '@react-navigation/native'
import ScreenName from '@/Navigators/Navigators'
import { Config } from '@/Config'
import moment from 'moment'

const { width } = Dimensions.get('window')
const DetailMember = ({ ishowSendPoint, data, type }) => {
  const { Layout, Images, Gutters, Fonts, Colors, BorderColors, Common, BackgroundColors } = useTheme()
  const { t } = useTranslation()
  const navigation = useNavigation()
  const handleDataTime = date => {
    const _MS_PER_DAY = 1000 * 60 * 60 * 24
    const milisecond = moment().valueOf() - moment(date).valueOf()
    let days = Math.floor(milisecond / _MS_PER_DAY)
    console.log(days)
    let text = ''
    if (days >= 365) {
      let year = Math.floor(days / 365)
      text = text + year.toString() + '年'
      days = days - year * 365

      if (days > 30) {
        let month = Math.floor(days / 30)
        text = text + month.toString() + 'ヶ月'
      }
  
      if(days <= 30) {
        text = text + '１ヶ月未満'
      }
    } else {
      if (days > 30) {
        let month = Math.floor(days / 30)
        text = text + month.toString() + 'ヶ月'
      }
  
      if(days <= 30) {
        text = '１ヶ月未満'
      }
    } 
    
    return text
  }

  const ViewTextCus = ({ text, value }) => {
    return (
      <View style={[Layout.row, Gutters.tinyTMargin, Layout.rowHCenter]}>
        <Text allowFontScaling={false} style={[Fonts.textSmall, { width: '20%' }]}>
          {text}
        </Text>
        <AntDesign name="caretright" size={15} color={Colors.text} style={Gutters.tinyHMargin} />
        <Text allowFontScaling={false} style={{ width: '75%', ...Fonts.textSmall }}>
          {value}
        </Text>
      </View>
    )
  }
  return (
    <View style={[Gutters.smallPadding, BorderColors.greyBoder2, Common.smallBorderRadius]}>
      <View style={ishowSendPoint ? Layout.justifyContentAround : null}>
        <View style={{ flexDirection: 'row' }}>
          <View>
            <Image
              style={[
                BorderColors.greyBoder2,
                {
                  width: width * 0.36,
                  height: width * 0.36,
                  borderRadius: 400,
                },
              ]}
              source={
                data?.staff_info?.avatar != null
                  ? {
                      uri: Config.IMAGE_URL + data?.staff_info?.avatar,
                    }
                  : Images.defaultAvatar
              }
              resizeMode="cover"
            />
          </View>

          <View style={[Gutters.smallPadding]}>
            {data?.staff_info === null ? (
              <View>
                <Text allowFontScaling={false} style={Fonts.titleSmall} numberOfLines={1}>
                  {data?.client?.company_name}
                </Text>
              </View>
            ) : (
              <View>
                <Text allowFontScaling={false} style={[Fonts.titleTiny, { fontSize: 26 }]} numberOfLines={2}>
                  {data?.staff_info?.lname + '' + data?.staff_info?.fname}
                </Text>
              </View>
            )}
            <Text allowFontScaling={false} style={Fonts.textSmall}>
              {t('joinDate')} {data?.staff_info?.date_of_joinning?.split('-').join('.')}
            </Text>
            <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.smallBMargin]}>
              (勤続{handleDataTime(data?.staff_info?.date_of_joinning)} )
            </Text>
          </View>
        </View>

        {ishowSendPoint && (
          <TouchableOpacity
            onPress={() => {
              navigation.navigate(ScreenName.CREATE_SEND_POINT, {
                userData: data.staff_info,
                type: type,
              })
            }}>
            <View
              style={[
                { width: width * 0.38 },
                BackgroundColors.blue,
                Gutters.smallVPadding,
                Layout.center,
                Common.smallBorderRadius,
              ]}>
              <Text allowFontScaling={false} style={[Fonts.textTiny, Fonts.textWhite]} numberOfLines={1}>
                {t('giveValuePoint')}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      </View>

      <View style={{ ...Gutters.smallHPadding }}>
        <ViewTextCus text={t('belongs')} value={data?.staff_info?.store?.store_name ?? ''} />
        <ViewTextCus text={t('position')} value={data?.usersOfficialPosition?.attribute ?? ''} />
        <ViewTextCus text={t('layer')} value={data?.staff_info?.layer?.layer ?? ''} />
        <ViewTextCus text={t('grade')} value={data?.staff_info?.layer?.grade ?? ' '} />
        <ViewTextCus text={t('qualification')} value={data?.staff_info?.qualified ?? ''} />
      </View>
    </View>
  )
}

DetailMember.propTypes = {}

DetailMember.defaultProps = {}

export default DetailMember
