import React from "react";
import { View, Text, Image, useColorScheme, Linking, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function about() {
  const theme = useColorScheme();
  const isDark = theme === "dark";

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: isDark ? "#121212" : "#F2F2F2",
        alignItems: "center",
        justifyContent: "center",
        padding: 25,
      }}
    >
      {/* App Icon */}
      <Image
        source={require("../assets/App_img/icon.jpg")} // <-- your logo
        style={{ width: 100, height: 100, borderRadius: 20, marginBottom: 25 }}
      />

      {/* App Name */}
      <Text
        style={{
          fontSize: 26,
          fontWeight: "bold",
          color: isDark ? "#FFF" : "#000",
          marginBottom: 10,
        }}
      >
        🎧 Sonix Player
      </Text>

      {/* Short Tagline */}
      <Text
        style={{
          color: isDark ? "#AAA" : "#444",
          fontSize: 16,
          textAlign: "center",
          marginBottom: 20,
        }}
      >
        Feel the rhythm. Enjoy the moment.  
        Your music, your vibe — anywhere, anytime.
      </Text>

      {/* About Description */}
      <Text
        style={{
          color: isDark ? "#CCC" : "#333",
          fontSize: 15,
          lineHeight: 22,
          textAlign: "center",
          marginBottom: 40,
        }}
      >
        Sonix Player is a modern, minimalist music player  
        designed for pure listening pleasure.  
        With seamless playback, albums, favorites, and beautiful UI themes,  
        it makes every beat come alive.
      </Text>

      {/* Buttons / Links */}
      <View style={{ flexDirection: "row", gap: 20 }}>
        <TouchableOpacity
          onPress={() => Linking.openURL("https://github.com/lakindu2008")}
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#1DB954",
            borderRadius: 30,
            paddingHorizontal: 20,
            paddingVertical: 10,
          }}
        >
          <Ionicons name="globe-outline" size={20} color="#fff" />
          <Text style={{ color: "#fff", marginLeft: 8, fontWeight: "600" }}>
            Github
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => Linking.openURL("https://www.instagram.com/lakindu_perera_/")}
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: isDark ? "#333" : "#DDD",
            borderRadius: 30,
            paddingHorizontal: 20,
            paddingVertical: 10,
          }}
        >
          <Ionicons
            name="mail-outline"
            size={20}
            color={isDark ? "#FFF" : "#000"}
          />
          <Text
            style={{
              color: isDark ? "#FFF" : "#000",
              marginLeft: 8,
              fontWeight: "600",
            }}
          >
            Follow Me
          </Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <Text
        style={{
          position: "absolute",
          bottom: 30,
          color: isDark ? "#777" : "#666",
          fontSize: 13,
        }}
      >
        © {new Date().getFullYear()} Sonix Player. All rights reserved.
      </Text>
    </View>
  );
}
