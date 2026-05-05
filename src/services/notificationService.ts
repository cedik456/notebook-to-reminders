import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false
  })
});

export async function scheduleTaskNotification(title: string, timeLabel: string) {
  const permission = await Notifications.getPermissionsAsync();
  let finalStatus = permission.status;

  if (finalStatus !== "granted") {
    const requested = await Notifications.requestPermissionsAsync();
    finalStatus = requested.status;
  }

  if (finalStatus !== "granted") {
    return { status: "permission-denied" as const };
  }

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("daily-plan", {
      name: "Daily Plan",
      importance: Notifications.AndroidImportance.DEFAULT
    });
  }

  const trigger = getNextTrigger(timeLabel);
  const notificationId = await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body: "From today's notebook plan"
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: trigger
    }
  });

  return { status: "scheduled" as const, notificationId };
}

function getNextTrigger(timeLabel: string) {
  const match = timeLabel.match(/^(\d{1,2}):(\d{2})\s(AM|PM)$/);
  const date = new Date();

  if (!match) {
    date.setMinutes(date.getMinutes() + 1);
    return date;
  }

  const [, hourText, minuteText, meridiem] = match;
  let hour = Number(hourText);
  const minute = Number(minuteText);

  if (meridiem === "PM" && hour !== 12) {
    hour += 12;
  }

  if (meridiem === "AM" && hour === 12) {
    hour = 0;
  }

  date.setHours(hour, minute, 0, 0);

  if (date.getTime() <= Date.now()) {
    date.setDate(date.getDate() + 1);
  }

  return date;
}
