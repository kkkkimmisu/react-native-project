import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import React, { useState } from "react";
import {useStore} from "./store";

export default function App() {
  const [number, setNumber] = useState(0);
  const { count, increase } = useStore();

  return (
    <View style={styles.container}>
     <Text style={{ fontSize: 50 }}>결과 : {count}</Text>
      <View style={{flexDirection: "row",gap: 10 }}>
        <Button title="증가" onPress={increase}/>
      </View>
      <StatusBar style="auto" />
    

    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
