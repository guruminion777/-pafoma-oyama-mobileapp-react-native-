import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { View, FlatList, Text } from 'react-native'
import { useTheme } from '@/Theme'
import { TouchableOpacity } from 'react-native-gesture-handler'
import FontAwesome from 'react-native-vector-icons/FontAwesome'

const Paging = ({ maxPage, page, numberRenderItem, setPage, data }) => {
  const {
    Common,
    Fonts,
    Gutters,
    Layout,
    Colors,
    BackgroundColors,
    Images,
    BorderColors,
  } = useTheme()
  const [pageList, setPageList] = useState([])
  const [pageCount, setPageCount] = useState(0)

  useEffect(() => {
    let temp = 0
    let arr = []
    if (data.length % numberRenderItem != 0) {
      temp = data.length / numberRenderItem + 1
    } else {
      temp = data.length / numberRenderItem
    }
    for (let index = 0; index < Math.floor(temp); index++) {
      arr.push(index)
    }
    setPageList(arr)
  }, [])

  const onPress = (item, index) => {
    if (
      index == maxPage - 1 &&
      maxPage < pageList.length &&
      item != pageList.length - 1
    ) {
      setPageCount(pageCount + 1)
    }
    if (index == 0 && item != 0) {
      setPageCount(pageCount - 1)
    }

    setPage(item)
  }

  return (
    <View style={[Gutters.regularBMargin, Gutters.smallVMargin, Layout.center]}>
      {pageCount ? 
      <FlatList
        scrollEnabled={false}
        horizontal
        showsVerticalScrollIndicator={false}
        data={pageList.slice(pageCount, pageCount + maxPage)}
        ListHeaderComponent={() => (
          <TouchableOpacity
            onPress={() =>
              onPress(
                page == 0 ? 0 : page - 1,
                pageList
                  .slice(pageCount, pageCount + maxPage)
                  .indexOf(page == 0 ? 0 : page - 1)
              )
            }
            style={Gutters.tinyHMargin}
          >
            <View
              style={[
                Gutters.tinyPadding,
                BorderColors.yellowBoder1,
                Common.smallBorderRadius,
                BackgroundColors.yellow,
              ]}
            >
              <View
                style={[
                  Fonts.smallText,
                  { width: 20, height: 20 },
                  Layout.center,
                ]}
              >
                <FontAwesome
                  name="chevron-left"
                  size={15}
                  color={Colors.white}
                />
              </View>
            </View>
          </TouchableOpacity>
        )}
        ListFooterComponent={() => (
          <TouchableOpacity
            onPress={() =>
              onPress(
                page == pageList.length - 1 ? pageList.length - 1 : page + 1,
                pageList
                  .slice(pageCount, pageCount + maxPage)
                  .indexOf(
                    page == pageList.length - 1 ? pageList.length - 1 : page + 1
                  )
              )
            }
            style={Gutters.tinyHMargin}
          >
            <View
              style={[
                Gutters.tinyPadding,
                BorderColors.yellowBoder1,
                Common.smallBorderRadius,
                BackgroundColors.yellow,
              ]}
            >
              <View
                style={[
                  Fonts.smallText,
                  { width: 20, height: 20 },
                  Layout.center,
                ]}
              >
                <FontAwesome
                  name="chevron-right"
                  size={15}
                  color={Colors.white}
                />
              </View>
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={(index) => index}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            onPress={() => onPress(item, index)}
            style={Gutters.tinyHMargin}
          >
            <View
              style={[
                Gutters.tinyPadding,
                BorderColors.greyBoder1,
                Common.smallBorderRadius,
                page == item ? BackgroundColors.blue : BackgroundColors.grey,
              ]}
            >
              <Text
                allowFontScaling={false}
                style={[
                  Fonts.smallText,
                  { width: 20, color: Colors.white },
                  Fonts.textCenter,
                ]}
              >
                {item + 1}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      /> : null }
    </View>
  )
}

Paging.propTypes = {}

Paging.defaultProps = {}

export default Paging
