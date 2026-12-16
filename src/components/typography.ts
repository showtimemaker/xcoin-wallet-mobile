import type { TextStyle } from 'react-native';

import { fontFamilies } from '../theme';

export function displayTextStyle(): TextStyle {
  return { fontFamily: fontFamilies.display900, textTransform: 'uppercase' };
}