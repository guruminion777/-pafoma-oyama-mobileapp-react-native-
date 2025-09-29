import { StyleSheet } from 'react-native'

/**
 *
 * @param Theme can be spread like {Colors, NavigationColors, Gutters, Layout, Common, ...args}
 * @return {*}
 */
export default function ({ Colors }) {
  return StyleSheet.create({
    /* Column Layouts */
    column: {
      flexDirection: 'column',
    },
    columnReverse: {
      flexDirection: 'column-reverse',
    },
    colCenter: {
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    },
    colVCenter: {
      flexDirection: 'column',
      alignItems: 'center',
    },
    colHCenter: {
      flexDirection: 'column',
      justifyContent: 'center',
    },
    /* Row Layouts */
    row: {
      flexDirection: 'row',
    },
    rowReverse: {
      flexDirection: 'row-reverse',
    },
    rowCenter: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    rowVCenter: {
      flexDirection: 'row',
      justifyContent: 'center',
    },
    rowHCenter: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    /* Default Layouts */
    center: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    alignItemsCenter: {
      alignItems: 'center',
    },
    alignItemsStart: {
      alignItems: 'flex-start',
    },
    alignItemsEnd: {
      alignItems: 'flex-end',
    },
    alignItemsStretch: {
      alignItems: 'stretch',
    },
    justifyContentCenter: {
      justifyContent: 'center',
    },
    justifyContentFlexEnd: {
      justifyContent: 'flex-end',
    },
    justifyContentAround: {
      justifyContent: 'space-around',
    },
    justifyContentBetween: {
      justifyContent: 'space-between',
    },
    scrollSpaceAround: {
      flexGrow: 1,
      justifyContent: 'space-around',
    },
    scrollSpaceBetween: {
      flexGrow: 1,
      justifyContent: 'space-between',
    },
    selfStretch: {
      alignSelf: 'stretch',
    },
    justifyContentEnd: {
      justifyContent: 'flex-end',
    },
    /* Sizes Layouts */
    fill: {
      flex: 1,
    },
    tinyLogo: {
      width: 35,
      height: 35,
    },
    smallLogo: {
      width: 90,
    },
    fillTOP: {
      flex: 7,
      alignItems: 'center',
      width: '100%',
      marginTop: 30,
    },
    flatLayout: {
      alignItems: 'center',
      width: '33%',
      paddingBottom: 10,
      paddingHorizontal: 10,
    },
    fullSize: {
      height: '100%',
      width: '100%',
    },
    fullWidth: {
      width: '100%',
    },
    halfWidth: {
      width: '50%',
    },
    halfHeight: {
      height: '50%',
    },
    fullHeight: {
      height: '100%',
    },
    sizedBox10: {
      height: 10,
    },
    sizedBox20: {
      height: 20,
    },
    /* Operation Layout */
    mirror: {
      transform: [{ scaleX: -1 }],
    },
    rotate90: {
      transform: [{ rotate: '90deg' }],
    },
    rotate90Inverse: {
      transform: [{ rotate: '-90deg' }],
    },
    border: {
      borderWidth: 1,
    },
    borderBox: {
      flex: 1,
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 8,
      borderWidth: 1,
      border: 1
    },
    borderBottomPrimary: {
      borderBottomWidth: 2,
      borderColor: Colors.red2,
    },
    borderBottomGreen: {
      borderBottomWidth: 2,
      borderColor: Colors.icon2,
    },
    borderBottom: {
      borderBottomWidth: 1,
    },
    positionAbsolute: {
      position: 'absolute',
    },
    tinyIcon: {
      width: 25,
      height: 25,
    },
    borderGrey: {
      borderColor: Colors.grey,
      borderWidth: 2,
    },
    shadow: {
      elevation: 6,
    },
    mt5: {
      marginTop: 5
    },
    mt10: {
      marginTop: 10
    }
  })
}
