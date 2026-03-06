import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Fonts } from "@/constants/theme";
import { searchCity } from "@/services/weatherApi";

import debounce from "lodash.debounce";

export default function ExploreScreen() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCities = async (text: string) => {
    if (text.length < 2) {
      setResults([]);
      return;
    }

    setLoading(true);

    const data = await searchCity(text);

    setResults(data);
    setLoading(false);
  };

  const debouncedSearch = useMemo(() => debounce(fetchCities, 500), []);

  const handleSearch = (text: string) => {
    setQuery(text);
    debouncedSearch(text);
  };

  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ThemedView style={styles.container}>
        <ThemedText type="title" style={styles.title}>
          Explore
        </ThemedText>

        <View style={styles.searchBox}>
          <TextInput
            placeholder="Search city..."
            placeholderTextColor="#ffffff80"
            value={query}
            onChangeText={handleSearch}
            style={styles.input}
          />
        </View>

        <FlatList
          data={results}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                  router.push({
                    pathname: "/",
                    params: {
                      lat: item.latitude,
                      lon: item.longitude,
                    city: item.name
                  },
                })
              }>
              <ThemedText style={styles.city}>{item.name}</ThemedText>

              <ThemedText style={styles.country}>{item.country}</ThemedText>
            </TouchableOpacity>
          )}
        />

        {loading && (
          <ThemedText style={styles.loading}>Searching...</ThemedText>
        )}
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 5,
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  title: {
    fontFamily: Fonts.rounded,
    color: "#fff",
    marginBottom: 20,
  },

  searchBox: {
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#ffffff15",
    padding: 14,
    borderRadius: 16,
    fontSize: 16,
    color: "#fff",
  },

  card: {
    padding: 18,
    borderRadius: 18,
    backgroundColor: "#ffffff10",
    marginBottom: 12,
  },

  city: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },

  country: {
    opacity: 0.8,
    marginTop: 3,
    color: "#fff",
  },

  loading: {
    marginTop: 10,
    color: "#fff",
  },
});
