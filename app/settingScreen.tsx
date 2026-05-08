import { useState } from "react";
import {Text, View, Switch, StyleSheet,StatusBar, Platform, ScrollView} from "react-native";


export default function SettingScreen() {
    const [settings, setSettings] = useState({
        notification: false,
        darkmode: false,
        biometrics: false,
        autoSave: false,
    });

    // Function to toggle a specific setting
    const toggleSetting = (key: string) => {
        setSettings((prev) => ({
            ...prev,
            [key]: !prev[key as keyof typeof prev],
        }));
    }

    // Function to render settings row
    const renderSettingRow = (label: string, subtitle: string, key: string) => {
        return (
          <View style={styles.settingRow} key={key}>
            <View style={styles.settingInfo}>
              <Text style={styles.label}>{label}</Text>
              {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
            </View>
            <Switch 
                value={settings[key as keyof typeof settings]}
                onValueChange={() => toggleSetting(key)}
                trackColor={{ false: "#e0e0e0", true: "#2ecc71" }}
                thumbColor='white'
            />
          </View>
        );
    }

    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Preferences</Text>
        <View style={styles.section}>
          {renderSettingRow(
            "Push Notification",
            "Receive updates and alerts",
            "notification"
          )}
          {renderSettingRow(
            "Dark Mode",
            "Enable dark theme for better night time experience",
            "darkmode"
          )}
          {renderSettingRow(
            "Biometric Login",
            "Use fingerpring or face ID",
            "biometrics"
          )}
          {renderSettingRow(
            "Auto Save",
            "Automatically save your progress",
            "autoSave"
          )}
        </View>
        <StatusBar barStyle={settings.darkmode ? "light-content" : "dark-content"} />
      </ScrollView>
    );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    flexGrow: 1,
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 24,
  }, 
  section: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 16,
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  label: {
    fontSize: 16,
    color: "#1a1a1a",
    fontWeight: "500",
  },
  subtitle: {
    fontSize: 16,
    color: "#1a1a1a",
    fontWeight: "500",
  },
});