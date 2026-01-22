import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { JobApplication } from "../types/application";
import StatusBadge from "./StatusBadge";

type Props = {
  item: JobApplication;
  onPress: (item: JobApplication) => void;
};

export default function ApplicationCard({ item, onPress }: Props) {
  const iconText = item.logoText ?? item.companyName?.[0]?.toUpperCase() ?? "?";

  return (
    <Pressable
      onPress={() => onPress(item)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.row}>
        <View style={styles.iconCircle}>
          <Text style={styles.iconText}>{iconText}</Text>
        </View>

        <View style={styles.middle}>
          <View style={styles.topRow}>
            <Text style={styles.title} numberOfLines={1}>
              {item.jobTitle}
            </Text>
            <StatusBadge status={item.status} />
          </View>

          <Text style={styles.company}>{item.companyName}</Text>
          <Text style={styles.date}>Applied: {item.appliedDate}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  pressed: {
    opacity: 0.85,
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: {
    fontSize: 16,
    fontWeight: "700",
  },
  middle: {
    flex: 1,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    alignItems: "flex-start",
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    flex: 1,
  },
  company: {
    marginTop: 6,
    fontSize: 14,
  },
  date: {
    marginTop: 4,
    fontSize: 12,
    color: "#6B7280",
  },
});
