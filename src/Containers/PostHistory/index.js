import React, { useState, useEffect } from 'react'
import {
  View,
  FlatList,
  ActivityIndicator,
  Text,
  Dimensions,
  AppState,
} from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, Footer, Paging } from '@/Components'
import { ListPostHistoryItem } from '@/Containers'
import { useNavigation } from '@react-navigation/native'
import { OpinionServices } from '@/Services/OpinionServices'
import { useDispatch } from 'react-redux'
import GetUnRead from '@/Store/News/GetUnRead'
const { height, width } = Dimensions.get('window')
const NUMBER_RENDER_ITEM = 9999
const MAX_PAGE = 5
const PostHistoryContainer = () => {
  const { t } = useTranslation()
  const { Gutters, Layout, BackgroundColors, Colors, Images } = useTheme()

  const navigation = useNavigation()
  const [page, setPage] = useState(0)
  const [listHistory, setListHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  const [appState, setAppState] = useState(AppState.currentState);
  
  useEffect(() => {
      const subscription = AppState.addEventListener('change', nextAppState => {
        console.log('アプリの状態が変わりました:', nextAppState);
        setAppState(nextAppState);
  
        // フォアグラウンドに戻った場合の処理
        if (nextAppState === 'active') {
          console.log('アプリがフォアグラウンドに戻りました!');
          setLoading(true)
          getList()
        }
      });
  
      // クリーンアップ処理
      return () => {
        subscription.remove();
      };
    }, []);

  useEffect(() => {
    getList()
  }, [])
  const getList = async () => {
    await OpinionServices.getHistory()
      .then((res) => {
        if (res.success) {
          setListHistory(res.data)
          setLoading(false)
          isRead()
        } else {
          Alert.alert(res.message)
        }
      })
      .catch((error) => {
        Alert.alert(error.message)
      })
  }
  const isRead = async () => {
    await OpinionServices.isRead()
      .then((res) => {
        if (res.success) {
          dispatch(GetUnRead.action())
        } else {
          Alert.alert(res.message)
        }
      })
      .catch((error) => {
        Alert.alert(error.message)
      })
  }
  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header
        isShowBack
        title={t('postHistory')}
        rightIcon
        iconName={Images.luckyOpinion}
      />
      {loading ? (
        <View style={Layout.fill}>
          <ActivityIndicator size="large" color={Colors.grey1} />
        </View>
      ) : listHistory.length == 0 ? (
        <View style={[Layout.fill, Layout.center]}>
          <Text allowFontScaling={false}>{t('noPost')}</Text>
        </View>
      ) : (
        <View style={[Gutters.smallPadding, Layout.fill]}>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={listHistory.slice(
              page * NUMBER_RENDER_ITEM,
              page * NUMBER_RENDER_ITEM + NUMBER_RENDER_ITEM
            )}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <ListPostHistoryItem
                listPostHistoryItem={item}
                onPress={() => {}}
              />
            )}
          />
          {listHistory.length != 0 ? (
            <Paging
              maxPage={MAX_PAGE}
              numberRenderItem={NUMBER_RENDER_ITEM}
              page={page}
              setPage={setPage}
              data={listHistory}
            />
          ) : null}
        </View>
      )}
      <Footer />
    </View>
  )
}

export default PostHistoryContainer
