import React, { useState, useEffect } from 'react'
import { Header, Footer, ListManualItem } from '@/Components'
import { View, Text, Image, FlatList, Dimensions, ActivityIndicator, Alert, StyleSheet, AppState } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { ManualServices } from '@/Services/ManualServices'
const { width, height } = Dimensions.get('window')
import { Config } from '@/Config'
import ScreenName from '@/Navigators/Navigators'
import SelectDropdown from 'react-native-select-dropdown';
import { useDispatch } from 'react-redux'
import GetUnRead from '@/Store/News/GetUnRead'

const ManualContainer = ({ navigation }) => {
  const { t } = useTranslation()
  const { Fonts, Gutters, Layout, BackgroundColors, Colors, Images } = useTheme()
  const [manuals, setManuals] = useState([])
  const [staff, setStaff] = useState()
  const [brand, setBrand] = useState()
  const [categories, setCategory] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(null)
  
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
        getManual();
        getCategory();
      }
    });

    // クリーンアップ処理
    return () => {
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    getManual();
    getCategory();
  }, [])

  useEffect(() => {
      getManual(); 
      console.log('category changed:', selectedCategory)
  }, [selectedCategory]);

  const getManual = async () => {

    await ManualServices.getManual( selectedCategory )
      .then(res => {
        if (res.success) {
          setManuals(res.data.manuals)
          setStaff(res.data.staff)
          setBrand(res.data.brand)
          setLoading(false)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const getCategory = async () => {
    await ManualServices.getManualCategory()
      .then(res => {
        if (res.success) {
          const categories = [{ id: null, name: '全てのカテゴリ' }, ...res.data.map(item => ({ id: item.id, name: item.name }))];
          setCategory(categories)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const onPressReading = async item => {
    navigation.navigate(ScreenName.PLAY_VIDEO, item)
    await ManualServices.reading(item?.id)
      .then(res => {
        if (res.success) {
          dispatch(GetUnRead.action())
          getManual()
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header isShowBack title={t('videoManual')} rightIcon iconName={Images.manual} />
      {loading ? (
        <View style={Layout.fill}>
          <ActivityIndicator size="large" color={Colors.grey1} />
        </View>
      ) : (
        <View style={Layout.fill}>
          <View style={[Layout.row, Gutters.smallPadding, Gutters.smallMargin]}>
            {brand && (
              <Image
                style={[{ height: height * 0.1, width: width * 0.22 }, BackgroundColors.text]}
                source={{
                  uri: Config.IMAGE_URL + brand.logo,
                }}
              />
            )}
            <View style={Gutters.smallHMargin}>
              <Text allowFontScaling={false} style={Fonts.textSmall}>
                {staff?.client?.company_name}
              </Text>
              <Text allowFontScaling={false} style={Fonts.textSmall}>
                {staff?.store?.store_name}
              </Text>
            </View>
          </View>
          <View style={[{marginVertical: 10, marginHorizontal: 10}]}>
            <SelectDropdown
              data={categories}
              defaultButtonText="全てのカテゴリ"
              onSelect={async (selectedItem, index) => {
                  setSelectedCategory(selectedItem.id);
              }}
              buttonTextAfterSelection={(selectedItem, index) => {                   
                return selectedItem.name;
              }}
              rowTextForSelection={(item, index) => {                   
                  return item.name;
              }}
              buttonStyle={styles.dropdownButton}
              dropdownStyle={styles.dropdown}
              buttonTextStyle={styles.dropdownButtonText}
            />
          </View>
          <View style={Layout.fill}>
            <FlatList
              showsVerticalScrollIndicator={false}
              data={manuals}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => <ListManualItem listManualItem={item} onPress={() => onPressReading(item)} />}
            />
          </View>
        </View>
      )}
      <View style={{ height: 100 }} />
      <View style={[Layout.positionAbsolute, { bottom: 0 }]}>
        <Footer />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  dropdown: {
    backgroundColor: '#EFEFEF',
    borderRadius: 8,
  },
  dropdownButtonText: {
    flex: 1,
    color: '#444',
    textAlign: 'center',
    fontSize: 16,
  },

  dropdownButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#FFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#444',
  },

  skillMapLabel : {
    fontSize: 16,
    marginBottom: 5
  }
});
export default ManualContainer
