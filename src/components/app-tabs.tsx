import { NativeTabs } from "expo-router/native-tabs";
import { useColorScheme } from "react-native";

import { Colors } from "@/constants/theme";

export default function AppTabs() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === "dark" ? "dark" : "light"];

  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundElement}
      tintColor={colors.primary}
      labelVisibilityMode="labeled"
      labelStyle={{
        default: { color: colors.text },
        selected: { color: colors.primary },
      }}
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={{
            default: require("../assets/images/tabIcons/home.png"),
            selected: require("../assets/images/tabIcons/home_active.png"),
          }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="search">
        <NativeTabs.Trigger.Label>Search</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={{
            default: require("../assets/images/tabIcons/search.png"),
            selected: require("../assets/images/tabIcons/search_active.png"),
          }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="wishlist">
        <NativeTabs.Trigger.Label>Wishlist</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={{
            default: require("../assets/images/tabIcons/heart.png"),
            selected: require("../assets/images/tabIcons/heart_active.png"),
          }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="cart">
        <NativeTabs.Trigger.Label>Cart</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={{
            default: require("../assets/images/tabIcons/bag.png"),
            selected: require("../assets/images/tabIcons/bag_active.png"),
          }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={{
            default: require("../assets/images/tabIcons/profile.png"),
            selected: require("../assets/images/tabIcons/profile_active.png"),
          }}
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
