import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { ApplicationStatus } from "../types/application";

type Props = {
  status: ApplicationStatus;
};

function getBadgeColor(status: ApplicationStatus) {
  switch (status) {
    case "Applied":
      return "#3B82F6";
    case "Under Review":
      return "#FBBF24";
    case "Interview":
      return "#22C55E";
    case "Rejected":
      return "#EF4444";
    case "Accepted":
      return "#A855F7";
  }
}

export default function StatusBadge({ status }: Props) {
  return (
    <View style={[styles.badge, { backgroundColor: getBadgeColor(status) }]}>
      <Text style={styles.badgeText}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    alignSelf: "flex-start",
  },
  badgeText: {
    color: "white",
    fontWeight: "700",
    fontSize: 12,
  },
});
