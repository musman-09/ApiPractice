/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View , } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView 
} from 'react-native-safe-area-context';
import ApiPractice from './Src/Screens/ApiPractice';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
          <SafeAreaView  style={styles.container}>
        <ApiPractice />
      </SafeAreaView>

    </SafeAreaProvider>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor  : "red",
    // borderWidth:4,
  },
});

export default App;
