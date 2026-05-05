import { Check, GripVertical, Pencil, Trash2 } from "lucide-react-native";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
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
    <View style={styles.row}>
      <GripVertical size={17} color="#C5CBD3" />
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: completed }}
        onPress={onToggle}
        style={[styles.circle, completed && styles.checkedCircle]}
      >
        {completed ? <Check size={14} color="#FFFFFF" strokeWidth={3} /> : null}
      </Pressable>
      {editable ? (
        <TextInput
          value={title}
          onChangeText={onChangeTitle}
          placeholder="Task"
          style={styles.input}
          placeholderTextColor={colors.muted}
        />
      ) : (
        <Text numberOfLines={2} style={[styles.title, completed && styles.completed]}>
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

const styles = StyleSheet.create({
  row: {
    minHeight: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 12,
    marginBottom: 9
  },
  circle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.4,
    borderColor: "#B8C0CC",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surface
  },
  checkedCircle: {
    backgroundColor: colors.primary,
    borderColor: colors.primary
  },
  title: {
    flex: 1,
    color: colors.text,
    fontSize: 14,
    fontWeight: "600"
  },
  completed: {
    color: colors.muted,
    textDecorationLine: "line-through"
  },
  input: {
    flex: 1,
    minHeight: 42,
    color: colors.text,
    fontSize: 14,
    fontWeight: "600"
  }
});
