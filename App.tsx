import React, { useMemo, useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { applications } from "./src/data/applications";
import type { ApplicationStatus, JobApplication } from "./src/types/application";
import ApplicationCard from "./src/components/ApplicationCard";

type StatusFilter = "All" | ApplicationStatus;

const STATUS_ORDER: ApplicationStatus[] = [
  "Applied",
  "Under Review",
  "Interview",
  "Rejected",
  "Accepted",
];

const STATUS_FILTER_OPTIONS: StatusFilter[] = [
  "All",
  "Applied",
  "Under Review",
  "Interview",
  "Rejected",
  "Accepted",
];

function toTime(dateStr: string) {
  const t = new Date(dateStr).getTime();
  return Number.isNaN(t) ? 0 : t;
}

export default function App() {
  const [filterStatus, setFilterStatus] = useState<StatusFilter>("All");
  const [filterOpen, setFilterOpen] = useState(false);

  const visibleApplications = useMemo(() => {
    const filtered =
      filterStatus === "All"
        ? applications
        : applications.filter((a) => a.status === filterStatus);

    const sorted = [...filtered].sort((a, b) => {
      const aIndex = STATUS_ORDER.indexOf(a.status);
      const bIndex = STATUS_ORDER.indexOf(b.status);
      if (aIndex !== bIndex) return aIndex - bIndex;
      return toTime(b.appliedDate) - toTime(a.appliedDate);
    });

    return sorted;
  }, [filterStatus]);

  function handlePress(item: JobApplication) {
    Alert.alert(
      item.jobTitle,
      `Status: ${item.status}\nApplied: ${item.appliedDate}`,
      [{ text: "OK" }]
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={["top"]}>
        <View style={styles.headerRow}>
          <View style={styles.headerText}>
            <Text style={styles.h1}>My Applications</Text>
            <Text style={styles.sub}>
              Total: {applications.length}
              {filterStatus !== "All" ? ` • Showing: ${visibleApplications.length}` : ""}
            </Text>
          </View>

          <Pressable onPress={() => setFilterOpen(true)} style={styles.filterBtn}>
            <Text style={styles.filterBtnText}>
              Filter{filterStatus === "All" ? "" : `: ${filterStatus}`}
            </Text>
          </Pressable>
        </View>

        <FlatList
          data={visibleApplications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ApplicationCard item={item} onPress={handlePress} />
          )}
          contentContainerStyle={styles.list}
        />

        <Modal visible={filterOpen} transparent animationType="fade">
          <Pressable style={styles.modalOverlay} onPress={() => setFilterOpen(false)}>
            <Pressable style={styles.modalCard} onPress={() => {}}>
              <Text style={styles.modalTitle}>Filter by status</Text>

              {STATUS_FILTER_OPTIONS.map((opt) => {
                const selected = opt === filterStatus;
                return (
                  <Pressable
                    key={opt}
                    onPress={() => {
                      setFilterStatus(opt);
                      setFilterOpen(false);
                    }}
                    style={[styles.optionRow, selected && styles.optionRowSelected]}
                  >
                    <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                      {opt}
                    </Text>
                  </Pressable>
                );
              })}

              <Pressable
                onPress={() => setFilterOpen(false)}
                style={styles.closeBtn}
              >
                <Text style={styles.closeBtnText}>Close</Text>
              </Pressable>
            </Pressable>
          </Pressable>
        </Modal>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  headerRow: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    alignItems: "center",
  },
  headerText: {
    flex: 1,
  },
  h1: {
    fontSize: 24,
    fontWeight: "800",
  },
  sub: {
    marginTop: 6,
    color: "#6B7280",
  },
  filterBtn: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
  },
  filterBtnText: {
    fontSize: 13,
    fontWeight: "700",
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    padding: 18,
  },
  modalCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 10,
  },
  optionRow: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  optionRowSelected: {
    backgroundColor: "#F3F4F6",
  },
  optionText: {
    fontSize: 14,
    fontWeight: "600",
  },
  optionTextSelected: {
    fontWeight: "800",
  },
  closeBtn: {
    marginTop: 10,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  closeBtnText: {
    fontSize: 14,
    fontWeight: "700",
  },
});
