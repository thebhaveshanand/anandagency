import React from 'react';
import { View, StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';
import panelHtml from './panelHtml';

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#0f6b3f', paddingTop: StatusBar.currentHeight || 0, paddingBottom: 16 }}>
      <StatusBar barStyle="light-content" backgroundColor="#0f6b3f" />
      <WebView
        originWhitelist={['*']}
        source={{ html: panelHtml, baseUrl: 'https://anand.local' }}
        javaScriptEnabled
        domStorageEnabled
        style={{ flex: 1 }}
      />
    </View>
  );
}
