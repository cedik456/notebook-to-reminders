/// <reference types="react-native-css/types" />

export {};

declare module "react-native" {
  interface TextInputProps {
    className?: string;
  }
}

declare module "react-native-safe-area-context" {
  interface NativeSafeAreaViewProps {
    className?: string;
  }
}

declare module "*.css";
