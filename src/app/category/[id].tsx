import { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  View,
} from "react-native";
import { ScreenHeader } from "@/components/screen-header";
import { useLocalSearchParams } from "expo-router";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { useTheme } from "@/hooks/use-theme";
import { Spacing } from "@/constants/theme";
import { getProductsByCategory, type Product } from "@/lib/products";

export default function CategoryScreen() {
  const { id, name } = useLocalSearchParams<{ id: string; name: string }>();
  const theme = useTheme();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const data = await getProductsByCategory(name ?? id ?? "");
        setProducts(data);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : ((err as { message?: string })?.message ??
              "Failed to load products.");
        setErrorMsg(message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id, name]);

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScreenHeader title={name ?? "Category"} />

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator color={theme.primary} />
        </View>
      ) : errorMsg ? (
        <View style={styles.centered}>
          <ThemedText style={{ color: "#DC2626" }}>{errorMsg}</ThemedText>
        </View>
      ) : products.length === 0 ? (
        <View style={styles.centered}>
          <ThemedText themeColor="textSecondary">
            No products in this category yet.
          </ThemedText>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.list}
          columnWrapperStyle={styles.row}
          renderItem={({ item }) => (
            <Pressable
              style={[
                styles.card,
                { backgroundColor: theme.backgroundElement },
              ]}
            >
              <Image
                source={{ uri: item.image_url ?? undefined }}
                style={styles.image}
                resizeMode="cover"
              />
              <ThemedText
                type="smallBold"
                numberOfLines={1}
                style={styles.name}
              >
                {item.name}
              </ThemedText>
              {item.brand_name ? (
                <ThemedText themeColor="textSecondary" type="small">
                  {item.brand_name}
                </ThemedText>
              ) : null}
              <ThemedText
                themeColor="primary"
                type="smallBold"
                style={styles.price}
              >
                ₦{item.price.toLocaleString()}
              </ThemedText>
            </Pressable>
          )}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  list: { padding: Spacing.three, gap: Spacing.three },
  row: { gap: Spacing.three },
  card: { flex: 1, borderRadius: Spacing.three, padding: Spacing.two, gap: 4 },
  image: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: Spacing.two,
    marginBottom: Spacing.two,
  },
  name: { marginTop: 4 },
  price: { marginTop: 2 },
});
