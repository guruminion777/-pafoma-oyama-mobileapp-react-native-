import React from 'react'
import { View, TouchableOpacity, Text } from 'react-native'
import { useTheme } from '@/Theme'

const QuestionTimerItem = ({ listQuestionItem, onPress }) => {
  const { Fonts, Common, BackgroundColors, BorderColors, Layout, Gutters } = useTheme()

  return listQuestionItem.show_passing === 0 ? (
    <View
      style={[
        Layout.justifyContentBetween,
        BorderColors.blueBoder2,
        Gutters.smallPadding,
        Gutters.smallMargin,
        Layout.col,
        Common.smallBorderRadius,
      ]}>
      <View
        style={[
          Layout.justifyContentBetween,
          Layout.row,
        ]}>
            <View
              style={[
                Number(listQuestionItem?.type) === 0 ? BackgroundColors.blue : BackgroundColors.orange,
                Gutters.tinyVPadding,
                Gutters.regularHPadding,
                Common.smallBorderRadius,
              ]}>
              <Text allowFontScaling={false} style={[Fonts.textSamll, Fonts.textWhite, Fonts.center, Fonts.textBold]}>
              勤続アンケート
              </Text>
            </View>

        <TouchableOpacity onPress={onPress}>
          <View
            style={[
              Number(listQuestionItem?.user_answer?.length) === 0 ? BackgroundColors.blue : BackgroundColors.grey,
              Gutters.tinyVPadding,
              Gutters.regularHPadding,
              Common.smallBorderRadius,
            ]}>
            {/* {listQuestionItem?.deadline_status ? (
              <Text allowFontScaling={false} style={[Fonts.textSamll, Fonts.textWhite, Fonts.center, Fonts.textBold]}>
                回答する
              </Text>
            ) : (
              <Text allowFontScaling={false} style={[Fonts.textSamll, Fonts.textWhite, Fonts.center, Fonts.textBold]}>
                回答期限終了
              </Text>
            )} */}
            <Text allowFontScaling={false} style={[Fonts.textSamll, Fonts.textWhite, Fonts.center, Fonts.textBold]}>
            回答する
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    
      <Text allowFontScaling={false} style={{ ...Fonts.textSmall, marginTop: 8 }}>
        {listQuestionItem.survey_name}
      </Text>
    </View>
  ) : null
}
export default QuestionTimerItem
