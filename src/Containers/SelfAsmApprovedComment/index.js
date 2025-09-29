/*
 * キャリアアップ 承認履歴
 */
import React, { useState, useEffect, useMemo } from 'react'
import { View, Text, ActivityIndicator, FlatList } from 'react-native'
import moment from 'moment'
import { useTheme } from '@/Theme'
import { SelfAssessmentService } from '@/Services/SelfAssessmentService'
import { Paging } from '@/Components'
import { UserServices } from '@/Services/UserServices'

const SelfAsmApprovedCommentContainer = () => {
  const NUMBER_RENDER_ITEM = 9999
  const MAX_PAGE = 5
  const { Common, Gutters, Layout, Colors, BackgroundColors, BorderColors } = useTheme()
  const [loading, setLoading] = useState(true)
  const [comments, setComments] = useState([])
  const [page, setPage] = useState(0)

  useEffect(() => {
    UserServices.getRole().then(roleRes => {
      const role = roleRes.data?.role || 1
      SelfAssessmentService.getApprovedComment().then(res => {
        // if ([1, 2].includes(role)) {
        //   setComments(
        //     res.data.filter(item => {
        //       if (item.type === 'first') {
        //         return true
        //       } else {
        //         return item.date
        //       }
        //     })
        //   )
        // } else if (role < 5) {
        //   setComments(
        //     res.data.filter(item => {
        //       if (item.type === 'first') {
        //         return item.date
        //       } else {
        //         return false
        //       }
        //     })
        //   )
        // } else {
          setComments(res.data)
        // }
        setLoading(false)
      })
    })
  }, [])

  const dataList = useMemo(() => {
    const sortedList = comments.sort((lhs, rhs) => {
      const lhsDate = moment(lhs.date, 'YYYY-MM-DD HH:mm')
      const rhsDate = moment(rhs.date, 'YYYY-MM-DD HH:mm')
      return rhsDate.unix() - lhsDate.unix()
    })
    return sortedList.slice(page * NUMBER_RENDER_ITEM, (page + 1) * NUMBER_RENDER_ITEM)
  }, [comments, page])

  const renderItem = ({ item }) => {
    return (
      <View
        style={[
          Layout.fill,
          BorderColors.greyBoder2,
          Gutters.largeTMargin,
          Gutters.tinyLMargin,
          Common.smallBorderRadius,
        ]}>
        <View style={[Layout.row, Gutters.smallPadding]}>
          <View style={[Layout.fill]}>
            {item.event_title !== '' ? (
              <View>
                <Text>
                  { item.event_title }
                </Text>
              </View>
            ) : null}
            <View style={item.event_title !== '' ? [Gutters.smallTMargin] : null}>
              <Text>
                {item.type === 'first' ? '1次' : '2次'}評価承認日時:{' '}
                {item.date ? moment(item.date).format('YYYY-MM-DD HH:mm') : ''}
              </Text>
            </View>
            <View style={[Gutters.smallTMargin]}>
              <Text>評価者: {item.name}</Text>
            </View>
            <View style={[Gutters.smallTMargin]}>
              <Text>コメント: {item.comment}</Text>
            </View>
          </View>
        </View>
      </View>
    )
  }

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      {loading ? (
        <View style={[Layout.fill, BackgroundColors.white]}>
          <ActivityIndicator size="large" color={Colors.grey1} />
        </View>
      ) : (
        <View style={Common.container}>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={dataList}
            keyExtractor={(_, index) => index.toString()}
            renderItem={renderItem}
          />

          {comments.length > 0 ? (
            <View style={Gutters.regularTMargin}>
              <Paging
                maxPage={MAX_PAGE}
                numberRenderItem={NUMBER_RENDER_ITEM}
                page={page}
                setPage={setPage}
                data={comments}
              />
            </View>
          ) : null}
        </View>
      )}
    </View>
  )
}

export default SelfAsmApprovedCommentContainer
