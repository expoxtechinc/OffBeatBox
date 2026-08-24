import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';

export default function UploadScreen() {
  const colors = useColors(); const insets = useSafeAreaInsets();
  const [title, setTitle] = useState<string>(''); const [fileName, setFileName] = useState<string>('');
  const chooseFile = async () => {
    const result = await DocumentPicker.getDocumentAsync({ type: 'audio/*', copyToCacheDirectory: true });
    if (!result.canceled) setFileName(result.assets[0]?.name ?? 'Audio selected');
  };
  const save = () => { if (!title.trim() || !fileName) { Alert.alert('Almost there', 'Add a title and choose an audio file to continue.'); return; } Alert.alert('Upload ready', 'Your track is queued for upload. Music uploads are free and never use premium credits.', [{ text: 'Done', onPress: () => router.back() }]); };
  return <ScrollView style={[styles.screen, { backgroundColor: colors.background }]} contentContainerStyle={{ paddingTop: insets.top + 18, paddingBottom: 40 }}>
    <View style={styles.header}><Pressable onPress={() => router.back()}><Feather name="arrow-left" size={23} color={colors.foreground} /></Pressable><Text style={[styles.heading, { color: colors.foreground }]}>Upload music</Text><View style={{ width: 23 }} /></View>
    <View style={[styles.freeBanner, { backgroundColor: colors.accent }]}><Feather name="check-circle" size={20} color={colors.primary} /><View style={{ flex: 1 }}><Text style={[styles.bannerTitle, { color: colors.foreground }]}>Upload free, always</Text><Text style={[styles.bannerText, { color: colors.mutedForeground }]}>Uploading never consumes premium uses.</Text></View></View>
    <Pressable testID="choose-audio" onPress={chooseFile} style={[styles.dropzone, { borderColor: colors.primary, backgroundColor: colors.card }]}><Feather name="music" size={27} color={colors.primary} /><Text style={[styles.dropTitle, { color: colors.foreground }]}>{fileName || 'Choose an audio file'}</Text><Text style={[styles.dropText, { color: colors.mutedForeground }]}>MP3, WAV, M4A or AAC · up to 200 MB</Text></Pressable>
    <Text style={[styles.label, { color: colors.mutedForeground }]}>TRACK TITLE</Text><TextInput testID="track-title" value={title} onChangeText={setTitle} placeholder="Give your track a name" placeholderTextColor={colors.mutedForeground} style={[styles.input, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.card }]} />
    {['Artist name', 'Album', 'Genre', 'Description'].map((label) => <View key={label}><Text style={[styles.label, { color: colors.mutedForeground }]}>{label.toUpperCase()}</Text><TextInput placeholder={label === 'Description' ? 'Tell listeners about this release' : `Add ${label.toLowerCase()}`} placeholderTextColor={colors.mutedForeground} style={[styles.input, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.card }, label === 'Description' && { height: 95, textAlignVertical: 'top' }]} multiline={label === 'Description'} /></View>)}
    <Pressable testID="publish-upload" onPress={save} style={[styles.button, { backgroundColor: colors.primary }]}><Text style={[styles.buttonText, { color: colors.primaryForeground }]}>Publish track</Text><Feather name="arrow-up-right" size={18} color={colors.primaryForeground} /></Pressable>
  </ScrollView>;
}
const styles = StyleSheet.create({ screen: { flex: 1, paddingHorizontal: 22 }, header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }, heading: { fontSize: 23, fontWeight: '800' }, freeBanner: { flexDirection: 'row', gap: 12, padding: 16, borderRadius: 17, marginBottom: 18 }, bannerTitle: { fontSize: 15, fontWeight: '800' }, bannerText: { fontSize: 12, marginTop: 4 }, dropzone: { borderWidth: 1.5, borderStyle: 'dashed', borderRadius: 19, height: 168, alignItems: 'center', justifyContent: 'center', marginBottom: 27 }, dropTitle: { fontSize: 16, fontWeight: '700', marginTop: 13 }, dropText: { fontSize: 12, marginTop: 7 }, label: { fontSize: 10, fontWeight: '800', letterSpacing: 1.3, marginBottom: 8 }, input: { borderWidth: 1, borderRadius: 13, paddingHorizontal: 14, height: 51, fontSize: 15, marginBottom: 19 }, button: { height: 54, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 8 }, buttonText: { fontSize: 15, fontWeight: '800' } });