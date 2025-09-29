import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { View, Text, ActivityIndicator, AppState } from 'react-native'
import { FlatList } from 'react-native-gesture-handler'
import { useTheme } from '@/Theme'
import { SkillMapServices } from '@/Services/SkillMapServices'
import { Paging } from '@/Components'
import { getIdMe } from '../../Utils/Storage'
import moment from 'moment'

const ChallengeEvaluationCommentsContainer = () => {
  const NUMBER_RENDER_ITEM = 9999
  const MAX_PAGE = 5
  const { Common, Gutters, Layout, Colors, BackgroundColors, BorderColors } = useTheme()
  const [loading, setLoading] = useState(true)
  const [comments, setComments] = useState([])
  const [page, setPage] = useState(0)

  const [appState, setAppState] = useState(AppState.currentState);
  
  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      console.log('アプリの状態が変わりました:', nextAppState);
      setAppState(nextAppState);

      // フォアグラウンドに戻った場合の処理
      if (nextAppState === 'active') {
        console.log('アプリがフォアグラウンドに戻りました!');
        setLoading(true)
        getIdMe().then(userId => {
          // Promise.all([SkillMapServices.getComments(), SkillMapServices.getChallengeEvaluation()]).then(res => {
          //   setComments(res[0].data || [])
          //   // console.log('res[0].data', res[0].data)
          //   // console.log('res[1].data', res[1].data)

          //   setLoading(false)
          // })
          SkillMapServices.getComments().then(res => {
              setComments(res.data || [])  
              setLoading(false)
            })
        })
      }
    });

    // クリーンアップ処理
    return () => {
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    getIdMe().then(userId => {
      // Promise.all([SkillMapServices.getComments(), SkillMapServices.getChallengeEvaluation()]).then(res => {
      //   setComments(res[0].data || [])
      //   // console.log('res[0].data', res[0].data)
      //   // console.log('res[1].data', res[1].data)

      //   setLoading(false)
      // })
      SkillMapServices.getComments().then(res => {
          setComments(res.data || [])  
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
            <View>
              <Text>評価承認日時: {item.date}</Text>
            </View>
            <View style={[Gutters.smallTMargin]}>
              <Text>評価者: {item.name}</Text>
            </View>
            <View style={[Gutters.smallTMargin]}>
              <Text>コメント: {item.comment}</Text>
            </View>
            <View style={[Layout.row, Gutters.smallTMargin]}>
              <Text>未承認項目: 
              </Text>
              <Text style={[Gutters.smallLMargin]}>
                  {item.notapproved?.map(c => (
                    c + "\n"
                  ))}
              </Text>
            </View>
          </View>
        </View>
      </View>
    )
  }

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      {comments.length === 0 && <Text style={[Gutters.smallPadding]}>フィードバック履歴はありません。</Text>}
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
            extraData={dataList}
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

export default ChallengeEvaluationCommentsContainer
