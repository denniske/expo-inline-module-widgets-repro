import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import {requireNativeModule} from "expo";
import AABuilds from "./widgets/AABuilds.widget";

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}


AABuilds.updateSnapshot({ count: 5 });

const AppUpdateModule = requireNativeModule('AppUpdateModule');
console.log('HELLO', AppUpdateModule.Hello)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
