import AsyncStorage from "@react-native-async-storage/async-storage";

const PROGRESS_KEY = "FITNESS_PROGRESS";

export async function saveProgress(data: any) {
  try {
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Failed to save progress", error);
  }
}

export async function loadProgress() {
  try {
    const stored = await AsyncStorage.getItem(PROGRESS_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error("Failed to load progress", error);
    return null;
  }
}
