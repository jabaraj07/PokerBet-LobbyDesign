import {ScrollView, StyleSheet, Text, View, TouchableOpacity} from "react-native";
import React from "react";

const FlatListComponent = ({allGameData}: {allGameData: any[]}) => {
  const getStatusColor = status => {
    switch (status?.toLowerCase()) {
      case "announced":
        return "#00CED1"; // Cyan
      case "started":
        return "#FF6B35"; // Orange
      case "register":
        return "#32CD32"; // Green
      case "registered":
        return "#4169E1"; // Blue
      default:
        return "#32CD32"; // Default green
    }
  };

  // const formatDate = date => {
  //   // You can format the date as needed
  //   return "14 Jul, 14:20";
  // };

  const formatDate = date => {
    if (!date) return "Date TBD";

    try {
      // If date is a string, convert to Date object
      const dateObj = typeof date === "string" ? new Date(date) : date;

      // Check if date is valid
      if (isNaN(dateObj.getTime())) {
        return "Invalid Date";
      }

      // Format: "14 Jul, 14:20"
      const day = dateObj.getDate();
      const month = dateObj.toLocaleDateString("en-US", {month: "short"});
      const hours = dateObj.getHours().toString().padStart(2, "0");
      const minutes = dateObj.getMinutes().toString().padStart(2, "0");

      return `${day} ${month}, ${hours}:${minutes}`;
    } catch (error) {
      return "Date Error";
    }
  };

  return (
    <ScrollView contentContainerStyle={[styles.content,allGameData.length === 0 && styles.emptyContainer]} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        {allGameData.length < 1 ? (
         <View style={styles.noDataContainer}>
           <Text style={styles.noDataText}>No games found</Text>
          </View>
        ) : (
          allGameData.map((item, index) => (
            <View style={styles.gameCard} key={item.id || index}>
              <View style={styles.cardHeader}>
                <View style={styles.leftSection}>
                  <Text style={styles.gameName}>{item.gameName || "Game Name"}</Text>
                  <Text style={styles.dateTime}>{formatDate(new Date())}</Text>
                </View>
                <View style={styles.rightSection}>
                  <View style={styles.playersInfo}>
                    <Text style={styles.playersIcon}>👥</Text>
                    <Text style={styles.playersText}>
                      {item.playerCount || 155}/{item.maxPlayers || 2000}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.cardBody}>
                <View style={styles.gameDetails}>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Prize</Text>
                    <Text style={styles.detailValue}>₹ {item.prize || 2500}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Buy in</Text>
                    <Text style={styles.detailValue}>{item.entryFees || 20}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Winner(s)</Text>
                    <Text style={styles.detailValue}>{item.winners || 28}</Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={[styles.statusButton, {backgroundColor: getStatusColor(item.status)}]}
                >
                  <Text style={styles.statusText}>{item.status || "Register"}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
};

export default FlatListComponent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#081027",
    padding: 10,
  },
  content: {
    // paddingBottom: 20,
  },
  gameCard: {
    backgroundColor: "#1F2A44",
    borderRadius: 12,
    marginBottom: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: "#2A3B5C",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 15,
  },
  leftSection: {
    flex: 1,
  },
  gameName: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  dateTime: {
    color: "#8A9BA8",
    fontSize: 12,
  },
  rightSection: {
    alignItems: "flex-end",
  },
  playersInfo: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2A3B5C",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  playersIcon: {
    marginRight: 4,
    fontSize: 12,
  },
  playersText: {
    color: "white",
    fontSize: 12,
    fontWeight: "500",
  },
  cardBody: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  gameDetails: {
    flexDirection: "row",
    flex: 1,
  },
  detailItem: {
    marginRight: 20,
  },
  detailLabel: {
    color: "#8A9BA8",
    fontSize: 12,
    marginBottom: 2,
  },
  detailValue: {
    color: "white",
    fontSize: 14,
    fontWeight: "500",
  },
  statusButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 80,
    alignItems: "center",
  },
  statusText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
  noDataText: {
    color: "white",
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
  },
  emptyContainer: {
  flexGrow: 1,               // fill remaining space
  justifyContent: "center", // center vertically
},
noDataContainer: {
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
  paddingTop: 10, // optional spacing
},
});
