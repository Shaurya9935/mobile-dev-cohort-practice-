import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

function NotesListScreen() {
  return (
    <View>
      <Text>Notes List Screen</Text>
    </View>
  )
}

function NoteEditorScreen() {
  return (
    <View>
      <Text>Note Editor Screen</Text>
    </View>
  )
}

export default function App() {
  const showEditor = false;

  return showEditor ? (
    <NoteEditorScreen />
  ) : (
    <NotesListScreen />
  );
}