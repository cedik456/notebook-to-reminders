import { ReactNode } from "react";
import { Pressable, Text, ViewStyle } from "react-native";

type Props = {
  children: ReactNode;
  onPress: () => void;
  disabled?: boolean;
  style?: ViewStyle;
};

export function PrimaryButton({ children, onPress, disabled, style }: Props) {
  const shouldWrapText =
    typeof children === "string" || typeof children === "number";

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      className={`min-h-touch-lg items-center justify-center rounded-control bg-app-primary ${
        disabled ? "opacity-45" : "active:bg-app-primary-dark"
      }`}
      style={style}
    >
      {shouldWrapText ? (
        <Text className="text-base font-extrabold text-white">{children}</Text>
      ) : (
        children
      )}
    </Pressable>
  );
}
