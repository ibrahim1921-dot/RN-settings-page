import { Text, View, StatusBar, Platform, StyleSheet, TextInput, Switch, Pressable } from "react-native";
import {useState} from 'react';
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function Index() {
  const [form, setForm] = useState({
    name: '',
    message: '',
  });
  const [isEnabled, setIsEnabled] = useState(false);
  return (
    <SafeAreaView style={styles.container}>
      <Pressable
        onPress={() => router.push("/settingScreen")}
        style={{
          backgroundColor: "#3498db",
          padding: 10,
          borderRadius: 5,
          alignSelf: "flex-end",
        }}
      >
        <Text style={{
          color: "white",
          fontSize: 16,
          fontWeight: "bold",
        }}>
          Settings
          </Text>
      </Pressable>
      <TextInput
        value={form.name}
        onChangeText={(text) => setForm((prev) => ({ ...prev, name: text }))}
        style={styles.input}
        keyboardType="default"
        placeholder="Enter your name..."
        secureTextEntry={false}
        autoCorrect={false}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.multilineText}
        value={form.message}
        onChangeText={(text) => setForm((prev) => ({ ...prev, message: text }))}
        keyboardType="email-address"
        placeholder="Enter your message..."
        multiline
      />
      <Text style={styles.text}>My name is {form.name}</Text>
      <Text style={styles.text}>My message is {form.message}</Text>
      <View style={styles.SwitchComponent}>
        <Text style={styles.switchText}>Dark Mode</Text>
        <Switch 
        value={isEnabled} 
        onValueChange={() => setIsEnabled((prev) => !prev)} 
        trackColor={{ false: "#767577", true: "#81b0ff" }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginHorizontal: 20,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  input: {
    height: 40,
    borderWidth: 2,
    marginTop: 20,
    padding: 8,
    borderRadius: 10,
  },
  text: {
    marginTop: 20,
    fontSize: 24,
    fontWeight: "bold",
  },
  multilineText: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "400",
    borderRadius: 10,
    borderWidth: 2,
    minHeight: 100,
    textAlignVertical: "top",
  },
  SwitchComponent: {
    marginTop: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    backgroundColor: "#f0f0f0",
    
    
    },
  switchText: {
    fontSize: 24,
    fontWeight: "500",
  }
});