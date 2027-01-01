import { SymbolView, type SymbolViewProps } from 'expo-symbols';

type SymbolNames = Exclude<SymbolViewProps['name'], string>;

type TabIconProps = {
  /** Icon on iPhone, from Apple's SF Symbols. */
  ios: SymbolNames['ios'];
  /** Icon on Android and the web, from Google's Material Symbols. */
  material: SymbolNames['android'];
  color: SymbolViewProps['tintColor'];
  size: number;
};

export function TabIcon({ ios, material, color, size }: TabIconProps) {
  return <SymbolView name={{ ios, android: material, web: material }} tintColor={color} size={size} />;
}
