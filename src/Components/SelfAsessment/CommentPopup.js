import React from 'react'
import moment from 'moment'
import { View, Text, TouchableOpacity, Modal, Dimensions } from 'react-native'
import { useTheme } from '@/Theme'
import AntDesign from 'react-native-vector-icons/AntDesign'
import { ScrollView } from 'react-native-gesture-handler'

const { width } = Dimensions.get('window')

const CommentPopup = ({ showPopUp, setShowPopUp, careerupUser, modalColor }) => {
  const { Common, Fonts, Gutters, Layout, Colors, BackgroundColors, BorderColors } = useTheme()
  if (!modalColor)
    modalColor = Colors.blue
  
  return (
    <Modal visible={showPopUp} transparent={true} animationType={'slide'}>
        <ScrollView contentContainerStyle={{flexGrow: 1}}>
            <View style={[Layout.fill, Layout.center]}>
                <View style={[Layout.fullSize, Layout.positionAbsolute, BackgroundColors.text, { opacity: 0.5 }]} />
                <View
                style={[{ width: width * 0.9 }, BackgroundColors.white, {borderColor: modalColor, borderWidth: 2}, Common.smallBorderRadius, Gutters.smallTMargin, Gutters.smallBMargin]}
                >
                <View
                    style={[
                    Layout.row,
                    Gutters.smallVPadding,
                    {
                        borderTopLeftRadius: 5,
                        borderTopRightRadius: 5,
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: modalColor
                    },
                    ]}
                >
                    <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold, Fonts.textWhite]}>
                    評価コメント
                    </Text>
                    <TouchableOpacity
                    style={{ position: 'absolute', right: 10, padding: 5 }}
                    onPress={() => setShowPopUp(false)}
                    >
                    <AntDesign name="close" size={24} color={Colors.white} />
                    </TouchableOpacity>
                </View>

                <View>
                    <View style={[Gutters.regularTMargin, Gutters.smallHPadding]}>
                    <Text allowFontScaling={false} style={(Fonts.textsmall, { marginTop: 20, marginBottom: 0 })}>
                    自己評価承認日時: {careerupUser.self_approved_at ? moment(careerupUser.self_approved_at).format('YYYY-MM-DD HH:mm:ss') : '未評価'}
                    </Text>              
                    <Text allowFontScaling={false} style={(Fonts.textsmall, { marginTop: 0, marginBottom: 0 })}>
                        コメント: {careerupUser?.self_comment}
                    </Text>
                    </View>
                </View>

                <View>
                    <View style={[Gutters.regularTMargin, Gutters.smallHPadding]}>
                    <Text allowFontScaling={false} style={(Fonts.textsmall, { marginTop: 20, marginBottom: 0 })}>
                        一次評価承認日時: {careerupUser.first_approved_at ? moment(careerupUser.first_approved_at).format('YYYY-MM-DD HH:mm:ss') : '未評価'}
                    </Text>
                    {careerupUser.first_approver?.staff_info ? (
                        <Text allowFontScaling={false} style={(Fonts.textsmall, { marginTop: 0, marginBottom: 0 })}>
                        承認者: {careerupUser.first_approver?.staff_info.lname} {careerupUser.first_approver?.staff_info.fname}
                        </Text>
                    ) : (
                        <Text allowFontScaling={false} style={(Fonts.textsmall, { marginTop: 0, marginBottom: 0 })}>
                        承認者: 削除済ユーザー
                        </Text>
                    )}
                    
                    <Text allowFontScaling={false} style={(Fonts.textsmall, { marginTop: 0, marginBottom: 0 })}>
                        コメント: {careerupUser?.first_approver_comment}
                    </Text>
                    </View>
                </View>
                {!!careerupUser?.second_approver_id && (
                    <View>
                    <View style={[Gutters.regularTMargin, Gutters.smallHPadding]}>
                        <Text allowFontScaling={false} style={(Fonts.textsmall, { marginTop: 20, marginBottom: 0 })}>
                        二次評価承認日時: {careerupUser.second_approved_at ? moment(careerupUser.second_approved_at).format('YYYY-MM-DD HH:mm:ss') : '未評価'}
                        </Text>
                        {careerupUser.second_approver?.staff_info ? (
                        <Text allowFontScaling={false} style={(Fonts.textsmall, { marginTop: 0, marginBottom: 0 })}>
                        承認者: {careerupUser.second_approver.staff_info.lname}{' '}
                        {careerupUser.second_approver.staff_info.fname}
                        </Text>
                        ) : (
                        <Text allowFontScaling={false} style={(Fonts.textsmall, { marginTop: 0, marginBottom: 0 })}>
                        承認者: 削除済ユーザー
                        </Text>
                        )}
                        {/* {!!careerupUser?.second_approver_comment && ( */}
                        <Text allowFontScaling={false} style={(Fonts.textsmall, { marginTop: 0, marginBottom: 0 })}>
                            コメント: {careerupUser?.second_approver_comment}
                        </Text>
                        {/* )} */}
                    </View>
                    </View>
                )}

                <TouchableOpacity
                    onPress={() => {
                    setShowPopUp(false)
                    }}
                    style={Gutters.largeVMargin}
                >
                    <View style={[Common.button.base, Gutters.smallMargin, {backgroundColor: modalColor}]}>
                    <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textWhite]}>
                        閉じる
                    </Text>
                    </View>
                </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    </Modal>
  )
}

export default CommentPopup
