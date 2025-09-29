/**
 * This file defines the base application styles.
 *
 * Use it to define generic component styles (e.g. the default text styles, default button styles...).
 */
import { StyleSheet } from 'react-native'
import buttonStyles from './components/Buttons'
import headerStyles from './components/Header'
import { useTheme } from '@/Theme'

/**
 *
 * @param Theme can be spread like {Colors, NavigationColors, Gutters, Layout, Common, ...args}
 * @return {*}
 */

export default function ({ Colors, ...args }) {
  return {
    button: buttonStyles({ Colors, ...args }),
    header: headerStyles({ Colors, ...args }),
    ...StyleSheet.create({
      backgroundPrimary: {
        backgroundColor: Colors.primary,
      },
      backgroundPink: {
        backgroundColor: Colors.pink,
      },
      backgroundReset: {
        backgroundColor: Colors.transparent,
      },
      backgroundGrey: {
        backgroundColor: Colors.greyW1,
      },
      textInput: {
        borderWidth: 2,
        borderColor: Colors.grey,
        backgroundColor: Colors.inputBackground,
        color: Colors.text,
        minHeight: 50,
        marginVertical: 10,
        paddingHorizontal: 10,
        borderRadius: 5,
      },
      buttonRounded: {
        borderWidth: 1,
        borderColor: Colors.blue,
        backgroundColor: Colors.blue,
        color: Colors.text,
        borderRadius: 50,
        width: '90%',
        textAlign: 'center',
        padding: 5,
        marginBottom: 5,
      },
      container: {
        flex: 1,
        paddingHorizontal: 10,
      },
      body: {
        flex: 9,
        paddingHorizontal: 10,
        paddingTop: 10,
      },
      box100: {
        width: 100,
        height: 100,
        backgroundColor: Colors.grey,
      },
      smallBorderRadius: {
        borderRadius: 10,
      },
      tinyBorderRadius: {
        borderRadius: 5,
      },
      textInputMulti: {
        borderWidth: 2,
        borderColor: Colors.grey,
        backgroundColor: Colors.inputBackground,
        color: Colors.text,
        height: 180,
        marginVertical: 10,
        borderRadius: 5,
        alignItems: 'flex-start',
        textAlignVertical: 'top',
      },
      icon: {
        width: 30,
        height: 30,
      },
      navCustom: {
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5,
      },
      redDot: {
        width: 15,
        height: 15,
        borderRadius: 10,
        right: -5,
        top: -5,
        position: 'absolute',
      },
      redDotHome: {
        width: 15,
        height: 15,
        borderRadius: 10,
        right: 0,
        top: 5,
        position: 'absolute',
      },
      redDotPoint: {
        width: 15,
        height: 15,
        borderRadius: 10,
        right: 0,
        top: 0,
        position: 'absolute',
      },
      redDotMyPoint: {
        width: 15,
        height: 15,
        borderRadius: 10,
        right: -15,
        top: -15,
        position: 'absolute',
      },

      unRead: {
        width: 20,
        height: 20,
        borderRadius: 20,
        right: -18,
        top: -5,
        position: 'absolute',
      },

      redDotOpinion: {
        width: 15,
        height: 15,
        borderRadius: 10,
        right: 5,
        top: 5,
        position: 'absolute',
      },

      redDotOpinionHisotry: {
        width: 15,
        height: 15,
        borderRadius: 10,
        right: -8,
        top: -8,
        position: 'absolute',
      },
    }),
  }
}
