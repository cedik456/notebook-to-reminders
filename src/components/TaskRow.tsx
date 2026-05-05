import { Check, GripVertical, Pencil, Trash2 } from "lucide-react-native";
import { Pressable, Text, TextInput, View } from "react-native";
import { colors } from "../theme";

type Props = {
  title: string;
  completed?: boolean;
  editable?: boolean;
  onChangeTitle?: (title: string) => void;
  onToggle?: () => void;
  onDelete?: () => void;
};

export function TaskRow({ title, completed, editable, onChangeTitle, onToggle, onDelete }: Props) {
  return (
    <View className="mb-2 min-h-task-row flex-row items-center gap-2.5 rounded-xl border border-app-line bg-app-surface px-3">
      <GripVertical size={17} color="#C5CBD3" />
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: completed }}
        onPress={onToggle}
        className={`h-check w-check items-center justify-center rounded-full border ${
          completed ? "border-app-primary bg-app-primary" : "border-slate-400 bg-app-surface"
        }`}
      >
        {completed ? <Check size={14} color="#FFFFFF" strokeWidth={3} /> : null}
      </Pressable>
      {editable ? (
        <TextInput
          value={title}
          onChangeText={onChangeTitle}
          placeholder="Task"
          className="min-h-11 flex-1 text-sm font-semibold text-app-ink"
          placeholderTextColor={colors.muted}
        />
      ) : (
        <Text numberOfLines={2} className={`flex-1 text-sm font-semibold ${completed ? "text-app-muted line-through" : "text-app-ink"}`}>
          {title}
        </Text>
      )}
      {editable ? (
        <Pressable accessibilityRole="button" onPress={onDelete} hitSlop={8}>
          <Trash2 size={18} color={colors.danger} />
        </Pressable>
      ) : (
        <Pencil size={17} color="#AAB2BD" />
      )}
    </View>
  );
}
