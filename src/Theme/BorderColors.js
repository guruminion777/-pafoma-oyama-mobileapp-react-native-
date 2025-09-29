import { StyleSheet } from 'react-native'

/**
 * Generate Styles depending on MetricsSizes vars availabled at ./Theme/Variables
 * Styles are like :
 * <size><direction><op>: {
 *    <op><direction>: <value>
 * }
 * where:
 * <size>: is the key of the variable included in MetricsSizes
 * <direction>: can be ['Bottom','Top','Right','Left','Horizontal','Vertical']
 * <op>: can be ['Margin', 'Padding']
 * <value>: is the value of the <size>
 */

/**
 *
 * @param Theme can be spread like {Colors, NavigationColors, Gutters, Layout, Common, ...args}
 * @return {*}
 */
export default function ({ Colors }) {
  return StyleSheet.create({
    ...Object.entries(Colors).reduce(
      (acc, [key, value]) => ({
        ...acc,
        /* Margins */
        [`${key}Boder4`]: {
            borderColor: value,
            borderWidth: 4,
        },
        [`${key}Boder2`]: {
          borderColor: value,
          borderWidth: 2,
        },
        [`${key}Boder1`]: {
          borderColor: value,
          borderWidth: 1,
        },
        [`${key}BorderBottom2`]: {
          borderColor: value,
          borderBottomWidth: 2,
        },
        [`${key}BorderRight2`]: {
          borderColor: value,
          borderRightWidth: 2,
        },
        [`${key}BorderRight1`]: {
          borderColor: value,
          borderRightWidth: 1,
        },
      }),
      {}
    ),
  })
}
