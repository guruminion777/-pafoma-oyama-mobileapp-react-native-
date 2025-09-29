/*
 * スキルマップ - 承認履歴
 */
import React, { useState, useEffect, useMemo } from 'react'
import { View, Text, ActivityIndicator, AppState } from 'react-native'
import { FlatList } from 'react-native-gesture-handler'
import { useTheme } from '@/Theme'
import { SkillMapServices } from '@/Services/SkillMapServices'
import { Paging } from '@/Components'
import moment from 'moment'

const ChallengeEvaluationListContainer = () => {
  const NUMBER_RENDER_ITEM = 9999
  const MAX_PAGE = 5
  const { Common, Gutters, Layout, Colors, BackgroundColors, BorderColors } = useTheme()
  const [loading, setLoading] = useState(true)
  const [evaluations, setEvaluations] = useState([])
  const [page, setPage] = useState(0)

  const dataList = useMemo(() => {
    const sortedList = evaluations.sort((lhs, rhs) => {
      const lhsDate = moment(lhs.date, 'YYYY-MM-DD HH:mm')
      const rhsDate = moment(rhs.date, 'YYYY-MM-DD HH:mm')
      return rhsDate.unix() - lhsDate.unix()
    })
    return sortedList.slice(page * NUMBER_RENDER_ITEM, (page + 1) * NUMBER_RENDER_ITEM)
  }, [evaluations, page])

  const [appState, setAppState] = useState(AppState.currentState);
  
  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      console.log('アプリの状態が変わりました:', nextAppState);
      setAppState(nextAppState);

      // フォアグラウンドに戻った場合の処理
      if (nextAppState === 'active') {
        console.log('アプリがフォアグラウンドに戻りました!');
        setLoading(true)
        SkillMapServices.getEvaluations().then(res => {
          if (res.success) {
            setEvaluations(res.data || [])
          }

          setLoading(false)
        })
      }
    });

    // クリーンアップ処理
    return () => {
      subscription.remove();
    };
  }, []);
  
  useEffect(() => {
    SkillMapServices.getEvaluations().then(res => {
      if (res.success) {
        setEvaluations(res.data || [])
      }

      setLoading(false)
    })
  }, [])

  const bossEvaluations = challenges => {
    return challenges.filter(c => c.boss_evaluation === 1)
  }

  const bossNotEvaluations = challenges => {
    return challenges.filter(c => c.boss_evaluation === 0 || c.boss_evaluation === null)
  }

  const renderItem = ({ item }) => {
    return (
      <View
        style={[
          Layout.fill,
          BorderColors.greyBoder2,
          Gutters.largeTMargin,
          Gutters.tinyLMargin,
          Common.smallBorderRadius,
        ]}
      >
        <View style={[Layout.row, Gutters.smallPadding]}>
          <View style={[Layout.fill]}>
            <View>
              <Text>{item.date}</Text>
            </View>
            <View style={[Gutters.smallTMargin]}>
              <Text>対象の従業員: {item.name}</Text>
            </View>
            <View style={[Gutters.smallTMargin]}>
              <Text>コメント: {item.comment}</Text>
            </View>
            {bossEvaluations(item.challenges).length > 0 && (
              <View style={[Gutters.smallTMargin]}>
                <Text>▼承認項目</Text>
                {bossEvaluations(item.challenges)?.map(c => (
                  <Text style={[Gutters.smallLMargin]}>
                    {c.skill_item.medium_item.item_name} {c.skill_item.item_content}
                  </Text>
                ))}
              </View>
            )}
            {bossNotEvaluations(item.challenges).length > 0 && (
              <View style={[Gutters.smallTMargin]}>
                <Text>▼未承認項目</Text>
                {bossNotEvaluations(item.challenges)?.map(c => (
                  <Text style={[Gutters.smallLMargin]}>
                    {c.skill_item.medium_item.item_name} {c.skill_item.item_content}
                  </Text>
                ))}
              </View>
            )}
          </View>
        </View>
      </View>
    )
  }

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      {evaluations.length === 0 && <Text style={[Gutters.smallPadding]}>承認履歴はありません。</Text>}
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

          {evaluations.length > 0 ? (
            <View style={Gutters.regularTMargin}>
              <Paging
                maxPage={MAX_PAGE}
                numberRenderItem={NUMBER_RENDER_ITEM}
                page={page}
                setPage={setPage}
                data={evaluations}
              />
            </View>
          ) : null}
        </View>
      )}
    </View>
  )
}

export default ChallengeEvaluationListContainer
