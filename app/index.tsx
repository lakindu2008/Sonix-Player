import { Text, View, ScrollView, StyleSheet, SafeAreaViewBase, Image, TouchableOpacity } from "react-native";
import '@expo/vector-icons';
import { Audio } from "expo-av";
import React, { useState, useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";
import Feather from '@expo/vector-icons/Feather';
import Slider from "@react-native-community/slider";
import { songs } from "./songsData";


export default function Index() {

   const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(1);
  const [isLooping, setIsLooping] = useState(false);

  const currentSong = songs[currentIndex];

  // Load and play a song
  const loadSong = async (index: number) => {
    if (sound) {
      await sound.unloadAsync();
    }
    const { sound: newSound } = await Audio.Sound.createAsync(
      songs[index].file,
      { shouldPlay: true }
    );
    setSound(newSound);
    setIsPlaying(true);

    newSound.setOnPlaybackStatusUpdate(onPlaybackStatusUpdate);
  };

  const onPlaybackStatusUpdate = (status: any) => {
    if (status.isLoaded) {
      setPosition(status.positionMillis);
      setDuration(status.durationMillis || 1);
      if (status.didJustFinish && !isLooping) {
        handleNext(); // go to next song automatically
      }
    }
  };

  useEffect(() => {
    loadSong(currentIndex);
    return () => {
      sound?.unloadAsync();
    };
  }, [currentIndex]);

  const handlePlayPause = async () => {
    if (!sound) return;
    const status = await sound.getStatusAsync();

    if (status.isPlaying) {
      await sound.pauseAsync();
      setIsPlaying(false);
    } else {
      await sound.playAsync();
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    if (currentIndex < songs.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0); // loop back to first song
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      setCurrentIndex(songs.length - 1); // go to last song
    }
  };

  const handleSeek = async (value: number) => {
    await sound?.setPositionAsync(value);
  };

  const handleReplay = async () => {
    if (!sound) return;
    await sound.setPositionAsync(0);
    await sound.playAsync();
  };

  const toggleLoop = async () => {
    if (!sound) return;
    const newLoop = !isLooping;
    await sound.setIsLoopingAsync(newLoop);
    setIsLooping(newLoop);
  };

  const formatTime = (millis: number) => {
    const totalSec = Math.floor(millis / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };


  return (
    <View style={styles.container} >
      <View style={styles.head}>
        <Text style={styles.txt1}>Sonix Pro</Text>
        <Image style={styles.icon} source={require('../assets/App_img/icon.jpg')}></Image>
      </View>

        <Image
        source={currentSong.cover}
        style={{
          width: 230,
          height: 230,
          borderRadius: 10,
          marginBottom: 30,
          marginTop:40
        }}
      />
      <Text style={{ color: "white", fontSize: 20, marginBottom: 5 }}>
        {currentSong.name}
      </Text>
      <Text style={{ color: "#888", marginBottom: 20 }}>
        {currentIndex + 1} / {songs.length}
      </Text>

      {/* Seek Bar */}
      <Slider
        minimumValue={0}
        maximumValue={duration}
        value={position}
        onSlidingComplete={handleSeek}
        minimumTrackTintColor="#1DB954"
        maximumTrackTintColor="#555"
        thumbTintColor="#1DB954"
        style={{ width: "85%", marginBottom: 10 }}
      />
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          width: "80%",
        }}
      >
        <Text style={{ color: "white" }}>{formatTime(position)}</Text>
        <Text style={{ color: "white" }}>{formatTime(duration)}</Text>
      </View>

      {/* Controls */}
      <View style={{ flexDirection: "row", marginTop: 28, gap: 25 }}>

        
        <TouchableOpacity onPress={toggleLoop}>
          <Ionicons
            name="repeat"
            size={30}
            color={isLooping ? "#1DB954" : "#999"}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={handlePrev}>
          <Ionicons name="play-skip-back" size={35} color="white" />
        </TouchableOpacity>

        <TouchableOpacity style={{marginTop:-10}} onPress={handlePlayPause}>
          <Feather
            name={isPlaying ? "pause-circle" : "play-circle"}
            size={55}
            color="#1DB954"
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={handleNext}>
          <Ionicons name="play-skip-forward" size={35} color="white" />
        </TouchableOpacity>

          <TouchableOpacity onPress={handleReplay}>
          <Ionicons name="refresh" size={35} color="#999" />
        </TouchableOpacity>
        
      </View>

      {/* Replay / Loop */}
      <View style={{ flexDirection: "row", marginTop: 25, gap: 30 }}>
      

      </View>


      </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor:"#0e0d0dff",
    alignItems:"center"
  },
  txt1:{
    color:"white",
    fontFamily:"poppins",
    fontSize:16,
    marginLeft:30
  },
  head:{
    marginTop:50,
    backgroundColor:"rgba(39, 41, 43, 1)",
    alignItems:"center",
    height:60,
    width:"90%",
    borderRadius:30,
    justifyContent:"center",
    boxShadow:"0px 0px 40px 0px rgba(0, 0, 0, 1)",
    flexDirection:"row",
    gap:165

  },
  icon:{
    width:50,
    height:50,
    borderRadius:50
  },

});

