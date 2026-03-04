import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const Footer = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button}>
        <MaterialCommunityIcons name="chat-outline" size={24} color="#075E54" />
        <Text style={styles.label}>Conversas</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <MaterialCommunityIcons
          name="account-group-outline"
          size={26}
          color="#666"
        />
        <Text style={styles.label}>Comunidades</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <MaterialCommunityIcons name="phone-outline" size={24} color="#666" />
        <Text style={styles.label}>Ligações</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingVertical: 10,
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: 20,
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
});

export default Footer;
