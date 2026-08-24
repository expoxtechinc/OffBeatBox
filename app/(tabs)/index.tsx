import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useColors } from '@/hooks/useColors';

const neon = require('../../assets/images/album-neon.png');
const midnight = require('../../assets/images/album-midnight.png');

type Track = { title: string; artist: string; image: number; length: string };
const tracks: Track[] = [
  { title: 'Afterglow', artist: 'Kairo North', image: neon, length: '3:42' },
  { title: 'Blue Hour', artist: 'Mina Sol', image: midnight, length: '4:18' },
  { title: 'Motion Study', artist: 'Kairo North', image: neon, length: '2:56' },
];

function TrackRow({ track, onPlay }: { track: Track; onPlay: () => void }) {
  const colors = useColors();
  const [liked, setLiked] = useState<boolean>(false);
  return (
    <Pressable onPress={onPlay} style={({ pressed }) => [styles.trackRow, pressed && { opacity: 0.72 }]}>
      <Image source={track.image} style={styles.trackArt} />
      <View style={styles.trackInfo}>
        <Text style={[styles.trackTitle, { color: colors.foreground }]}>{track.title}</Text>
        <Text style={[styles.trackArtist, { color: colors.mutedForeground }]}>{track.artist} · {track.length}</Text>
      </View>
      <Pressable testID={`like-${track.title}`} onPress={() => setLiked((value) => !value)} hitSlop={12}>
        <Feather name={liked ? 'heart' : 'heart'} size={19} color={liked ? colors.primary : colors.mutedForeground} />
      </Pressable>
      <Feather name="more-horizontal" size={20} color={colors.mutedForeground} style={styles.more} />
    </Pressable>
  );
}

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [playing, setPlaying] = useState<boolean>(false);
  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 14, paddingBottom: 118 }}>
        <View style={styles.topbar}>
          <View>
            <Text style={[styles.eyebrow, { color: colors.primary }]}>MONDAY, AUG 24</Text>
            <Text style={[styles.greeting, { color: colors.foreground }]}>Good evening, Alex</Text>
          </View>
          <Pressable testID="notifications" style={[styles.iconButton, { backgroundColor: colors.card }]}><Feather name="bell" size={20} color={colors.foreground} /></Pressable>
        </View>
        <Pressable testID="search-home" onPress={() => router.push('/(tabs)/search')} style={[styles.search, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Feather name="search" size={18} color={colors.mutedForeground} /><Text style={[styles.searchText, { color: colors.mutedForeground }]}>Search songs, artists, albums</Text>
        </Pressable>
        <View style={styles.sectionHeader}><Text style={[styles.sectionTitle, { color: colors.foreground }]}>Your daily mix</Text><Text style={[styles.seeAll, { color: colors.primary }]}>See all</Text></View>
        <Pressable testID="featured-mix" onPress={() => { setPlaying(true); router.push('/player'); }} style={[styles.hero, { backgroundColor: colors.primary }]}>
          <View style={styles.heroCopy}><Text style={styles.heroLabel}>MADE FOR YOU</Text><Text style={styles.heroTitle}>Late night{"\n"}frequencies</Text><Text style={styles.heroSub}>A smooth selection for the quiet hours.</Text><View style={styles.playCircle}><Feather name="play" size={18} color={colors.primary} /></View></View>
          <Image source={neon} style={styles.heroArt} />
        </Pressable>
        <View style={styles.sectionHeader}><Text style={[styles.sectionTitle, { color: colors.foreground }]}>Trending now</Text><Text style={[styles.seeAll, { color: colors.primary }]}>View all</Text></View>
        {tracks.map((track) => <TrackRow key={track.title} track={track} onPlay={() => { setPlaying(true); router.push('/player'); }} />)}
        <View style={[styles.uploadPrompt, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.uploadIcon, { backgroundColor: colors.accent }]}><Feather name="upload-cloud" size={21} color={colors.primary} /></View>
          <View style={{ flex: 1 }}><Text style={[styles.promptTitle, { color: colors.foreground }]}>Share your sound</Text><Text style={[styles.promptSub, { color: colors.mutedForeground }]}>Upload music free, always.</Text></View>
          <Pressable testID="upload-home" onPress={() => router.push('/upload')}><Text style={[styles.seeAll, { color: colors.primary }]}>Upload</Text></Pressable>
        </View>
      </ScrollView>
      {playing && <Pressable testID="mini-player" onPress={() => router.push('/player')} style={[styles.miniPlayer, { backgroundColor: colors.card, borderColor: colors.border }]}><Image source={neon} style={styles.miniArt} /><View style={{ flex: 1 }}><Text style={[styles.trackTitle, { color: colors.foreground }]}>Afterglow</Text><Text style={[styles.trackArtist, { color: colors.mutedForeground }]}>Kairo North</Text></View><Feather name="pause" size={21} color={colors.primary} /><Feather name="chevron-up" size={20} color={colors.mutedForeground} /></Pressable>}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  topbar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 22, marginBottom: 22 },
  eyebrow: { fontSize: 11, fontWeight: '700', letterSpacing: 1.6 },
  greeting: { fontSize: 27, fontWeight: '700', marginTop: 7, letterSpacing: -0.5 },
  iconButton: { height: 43, width: 43, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  search: { marginHorizontal: 22, height: 50, borderRadius: 16, borderWidth: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, gap: 11 },
  searchText: { fontSize: 14 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 22, marginTop: 29, marginBottom: 14 },
  sectionTitle: { fontSize: 20, fontWeight: '700', letterSpacing: -0.3 },
  seeAll: { fontSize: 13, fontWeight: '700' },
  hero: { marginHorizontal: 22, minHeight: 185, borderRadius: 22, overflow: 'hidden', flexDirection: 'row' },
  heroCopy: { padding: 20, flex: 1, zIndex: 1 },
  heroLabel: { fontSize: 10, fontWeight: '800', letterSpacing: 1.5, color: '#26300E' },
  heroTitle: { fontSize: 27, lineHeight: 28, fontWeight: '800', color: '#10130B', marginTop: 12, letterSpacing: -0.8 },
  heroSub: { fontSize: 12, color: '#374319', marginTop: 11, maxWidth: 170, lineHeight: 17 },
  heroArt: { height: 185, width: 172, position: 'absolute', right: 0, opacity: 0.78 },
  playCircle: { width: 35, height: 35, borderRadius: 20, backgroundColor: '#10130B', alignItems: 'center', justifyContent: 'center', marginTop: 13 },
  trackRow: { marginHorizontal: 22, flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  trackArt: { width: 52, height: 52, borderRadius: 11 },
  trackInfo: { flex: 1, marginLeft: 13 },
  trackTitle: { fontSize: 15, fontWeight: '700' },
  trackArtist: { fontSize: 12, marginTop: 5 },
  more: { marginLeft: 16 },
  uploadPrompt: { marginHorizontal: 22, marginTop: 15, padding: 14, borderRadius: 17, borderWidth: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  uploadIcon: { height: 42, width: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  promptTitle: { fontWeight: '700', fontSize: 14 },
  promptSub: { fontSize: 12, marginTop: 4 },
  miniPlayer: { position: 'absolute', left: 12, right: 12, bottom: 88, borderWidth: 1, borderRadius: 17, padding: 8, flexDirection: 'row', alignItems: 'center', gap: 11, shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 12, elevation: 5 },
  miniArt: { width: 43, height: 43, borderRadius: 11 },
});