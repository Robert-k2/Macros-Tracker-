import { getMeals, Meal } from "@/storage/meals";
import { globalStyles } from "@/styles/global";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, Text } from "react-native";
import CopyButton from "../components/Copybutton";
import HomeHeader from "../components/HomeHeader";
import MacroGrid from "../components/MacroGrid";
import RecentMeals from "../components/RecentMeals";
import ReminderToggle from "../components/ReminderToggle";
import ShareButton from "../components/Sharebutton";

export default function HomeScreen() {
  const [meals, setMeals] = useState<Meal[]>([]);

  const loadMeals = async () => {
    const data = await getMeals();
    setMeals(data);
    console.log("Loaded meals:", data);
  };

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, []),
  );

  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>MacroZone</Text>
      <ShareButton meals={meals} />
      <HomeHeader />
      <CopyButton meals={meals} />
      <ReminderToggle />
      <MacroGrid meals={meals} />
      <RecentMeals meals={meals} onDelete={loadMeals} />
    </ScrollView>
  );
}
