import { useEffect, useState } from "react";
import {
  Image,
  ImageBackground,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Pressable,
  View,
  Dimensions,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useTheme } from "@/hooks/use-theme";
import { Spacing } from "@/constants/theme";
import { getProducts, type Product } from "@/lib/products";
import { useAuth } from "@/context/authcontext";
const { width: SCREEN_WIDTH } = Dimensions.get("window");
import { useRouter } from "expo-router";
import { HOME_CATEGORIES } from "@/constants/home-categories";
const BANNER_SLIDES = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800",
    title: "FOREVER 21",
    subtitle: "Big Fashion Festival",
    discount: "70% - 80% Off",
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800",
    title: "NEW ARRIVALS",
    subtitle: "Fresh Styles Weekly",
    discount: "Up to 50% Off",
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800",
    title: "SUMMER SALE",
    subtitle: "Beat the Heat in Style",
    discount: "Up to 40% Off",
  },
];

// const CATEGORIES = [
//   { id: "men", name: "Men", image: require("../../assets/categories/men.png") },
//   {
//     id: "women",
//     name: "Women",
//     image: require("../../assets/categories/women.png"),
//   },
//   {
//     id: "kids",
//     name: "Kids",
//     image: require("../../assets/categories/kids.png"),
//   },
//   {
//     id: "western",
//     name: "Western Wear",
//     image: require("../../assets/categories/wastern.png"),
//   },
//   {
//     id: "footwear",
//     name: "Footwear",
//     image: require("../../assets/categories/men.png"),
//   },
//   {
//     id: "bags",
//     name: "Bags",
//     image: require("../../assets/categories/kids.png"),
//   },
//   {
//     id: "accessories",
//     name: "Accessories",
//     image: require("../../assets/categories/women.png"),
//   },
//   {
//     id: "sportswear",
//     name: "Sportswear",
//     image: require("../../assets/categories/wastern.png"),
//   },
// ];
export default function HomeScreen() {
  const theme = useTheme();
  const { user } = useAuth();
  const router = useRouter();
  const firstName = user?.user_metadata?.full_name?.split(" ")[0] ?? "there";
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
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

    loadProducts();
  }, []);

  if (loading) {
    return (
      <ThemedView style={styles.centered}>
        <ActivityIndicator color={theme.primary} />
      </ThemedView>
    );
  }

  if (errorMsg) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText style={{ color: "#DC2626" }}>{errorMsg}</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
              <ThemedText style={styles.avatarText}>
                {firstName[0]?.toUpperCase()}
              </ThemedText>
            </View>
            <View>
              <ThemedText themeColor="textSecondary" type="small">
                Hello,
              </ThemedText>
              <ThemedText type="smallBold">{firstName}</ThemedText>
            </View>
          </View>
          <View style={styles.headerRight}>
            <Pressable style={styles.iconButton}>
              <Ionicons name="search-outline" size={22} color={theme.text} />
            </Pressable>
            <Pressable style={styles.iconButton}>
              <Ionicons
                name="notifications-outline"
                size={22}
                color={theme.text}
              />
            </Pressable>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesScroll}
          contentContainerStyle={styles.categoriesRow}
        >
          <Pressable
            style={styles.categoryItem}
            onPress={() => router.push("/all-categories")}
          >
            <View
              style={[
                styles.categoryIconCircle,
                { backgroundColor: theme.backgroundElement },
              ]}
            >
              <Ionicons name="grid-outline" size={22} color={theme.primary} />
            </View>
            <ThemedText type="small" style={styles.categoryLabel}>
              Categories
            </ThemedText>
          </Pressable>
          {HOME_CATEGORIES.map((cat) => (
            <Pressable
              key={cat.id}
              style={styles.categoryItem}
              onPress={() =>
                router.push({
                  pathname: "/category/[id]",
                  params: { id: cat.id, name: cat.name },
                })
              }
            >
              <Image source={cat.image} style={styles.categoryImage} />
              <ThemedText
                type="small"
                numberOfLines={1}
                style={styles.categoryLabel}
              >
                {cat.name}
              </ThemedText>
            </Pressable>
          ))}
        </ScrollView>

        <View
          style={{
            marginTop: Spacing.two,
          }}
        >
          <FlatList
            data={BANNER_SLIDES}
            keyExtractor={(item) => item.id}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(
                e.nativeEvent.contentOffset.x / SCREEN_WIDTH,
              );
              setActiveSlide(index);
            }}
            renderItem={({ item }) => (
              <View style={{ width: SCREEN_WIDTH }}>
                <ImageBackground
                  source={{ uri: item.image }}
                  style={styles.banner}
                  imageStyle={styles.bannerImage}
                >
                  <View style={styles.bannerOverlay} />
                  <View style={styles.bannerContent}>
                    <ThemedText style={styles.bannerTitle}>
                      {item.title}
                    </ThemedText>
                    <ThemedText style={styles.bannerSubtitle}>
                      {item.subtitle}
                    </ThemedText>
                    <View style={styles.bannerBadge}>
                      <ThemedText style={styles.bannerBadgeText}>
                        {item.discount}
                      </ThemedText>
                    </View>
                    <Pressable style={styles.bannerButton}>
                      <ThemedText style={styles.bannerButtonText}>
                        Explore
                      </ThemedText>
                    </Pressable>
                    <View style={styles.dotsRow}>
                      {BANNER_SLIDES.map((_, index) => (
                        <View
                          key={index}
                          style={[
                            styles.dot,
                            {
                              backgroundColor:
                                index === activeSlide
                                  ? "#fff"
                                  : "rgba(255,255,255,0.4)",
                            },
                          ]}
                        />
                      ))}
                    </View>
                  </View>
                </ImageBackground>
              </View>
            )}
          />
        </View>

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
      </SafeAreaView>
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

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.two,
  },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: Spacing.two },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  headerRight: { flexDirection: "row", gap: Spacing.two },
  iconButton: { padding: Spacing.one },
  categoriesScroll: {
    height: 200,
    paddingVertical: Spacing.one,
    // backgroundColor: "red",
    // paddingVertical: Spacing.six,
    //paddingBottom: Spacing.six,
  },
  categoriesRow: {
    paddingHorizontal: Spacing.three,
    gap: Spacing.four,
    // paddingBottom: Spacing.six,
  },
  categoryItem: { alignItems: "center" },
  categoryIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 4,
  },
  categoryImage: {
    width: 52,
    height: 52,
    borderRadius: 26,
    marginBottom: 4,
  },
  categoryLabel: {
    textAlign: "center",
    // width: 60,
    paddingHorizontal: Spacing.half,
  },

  banner: {
    marginHorizontal: Spacing.three,
    marginBottom: Spacing.three,
    borderRadius: Spacing.three,
    minHeight: 200,
    justifyContent: "center",
    overflow: "hidden",
  },
  bannerImage: { borderRadius: Spacing.three },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  bannerContent: { padding: Spacing.four, alignItems: "center" },
  bannerTitle: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  bannerSubtitle: { color: "#fff", fontSize: 14, marginTop: 4 },
  bannerBadge: {
    backgroundColor: "#E85D5D",
    borderRadius: 20,
    paddingHorizontal: Spacing.three,
    paddingVertical: 4,
    marginTop: Spacing.two,
  },
  bannerBadgeText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
  bannerButton: {
    borderWidth: 1.5,
    borderColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: Spacing.five,
    paddingVertical: Spacing.two,
    marginTop: Spacing.three,
  },
  bannerButtonText: { color: "#fff", fontWeight: "bold" },

  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginTop: Spacing.three,
  },
  dot: { width: 16, height: 4, borderRadius: 2 },
});
