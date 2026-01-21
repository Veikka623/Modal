import React, { useState } from 'react';
import { StyleSheet, Text, View, Modal, Pressable } from 'react-native';

export default function App() {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.container}>
      {}
      <Pressable onPress={() => setVisible(true)}>
        <Text>Press</Text>
      </Pressable>

      <Modal
        visible={visible}
        transparent={false}
        onRequestClose={() => setVisible(false)} 
      >
        <View style={styles.container}>
          <Text>Pressed</Text>
          <Pressable onPress={() => setVisible(false)}>
            <Text style={{ fontWeight: 'bold' }}>Close</Text>
          </Pressable>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
  },
});