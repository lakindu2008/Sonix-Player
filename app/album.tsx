import React, { useState, useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { Audio } from "expo-av";
import { Ionicons } from "@expo/vector-icons";
import { songs } from "./songsData";

export default function Album () {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [currentSong, setCurrentSong] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // cleanup when leaving screen
  useEffect(() => {
    return () => {
      sound?.unloadAsync();
    };
  }, [sound]);

  const handlePlayPause = async (index: number) => {
    // If the same song is pressed again
    if (currentSong === index) {
      if (sound && isPlaying) {
        await sound.pauseAsync();
        setIsPlaying(false);
      } else if (sound && !isPlaying) {
        await sound.playAsync();
        setIsPlaying(true);
      }
      return;
    }

    // New song pressed — stop previous and play new
    if (sound) {
      await sound.unloadAsync();
    }

    const { sound: newSound } = await Audio.Sound.createAsync(
      songs[index].file,
      { shouldPlay: true }
    );
    setSound(newSound);
    setCurrentSong(index);
    setIsPlaying(true);

    // auto reset when song finishes
    newSound.setOnPlaybackStatusUpdate((status) => {
      if (status.isLoaded && status.didJustFinish) {
        setIsPlaying(false);
        setCurrentSong(null);
      }
    });
  };

  const renderItem = ({ item, index }: any) => {
    const isThisPlaying = isPlaying && currentSong === index;

    return (
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingVertical: 12,
          paddingHorizontal: 16,
          borderBottomColor: "#333",
          borderBottomWidth: 1,
        }}
      >
        <Text style={{ color: "white", fontSize: 16 }}>{item.name}</Text>

        <TouchableOpacity onPress={() => handlePlayPause(index)}>
          <Ionicons
            name={isThisPlaying ? "pause-circle" : "play-circle"}
            size={40}
            color="#1DB954"
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#121212", paddingTop: 50 }}>
      <Text
        style={{
          color: "white",
          fontSize: 22,
          textAlign: "center",
          marginBottom: 20,
        }}
      >
              </Text>

      <FlatList
        data={songs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}
