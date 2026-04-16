import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@food_tracker_history';

export interface FoodRecord {
  id: string;
  name: string;
  confidence: number;
  image_url: string;
  nutrition: {
    calories: number;
    protein: number;
    fat: number;
    carbohydrates: number;
    fiber: number;
    sugar: number;
  };
  serving_size: string;
  timestamp: string;
}

// 保存食物记录
export const saveFoodRecord = async (record: FoodRecord) => {
  try {
    const existingRecords = await getFoodRecords();
    const updatedRecords = [record, ...existingRecords];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRecords));
  } catch (error) {
    console.error('Error saving food record:', error);
    throw error;
  }
};

// 获取所有食物记录
export const getFoodRecords = async (): Promise<FoodRecord[]> => {
  try {
    const records = await AsyncStorage.getItem(STORAGE_KEY);
    return records ? JSON.parse(records) : [];
  } catch (error) {
    console.error('Error getting food records:', error);
    return [];
  }
};

// 删除食物记录
export const deleteFoodRecord = async (id: string) => {
  try {
    const existingRecords = await getFoodRecords();
    const updatedRecords = existingRecords.filter(record => record.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRecords));
  } catch (error) {
    console.error('Error deleting food record:', error);
    throw error;
  }
};

// 清空所有记录
export const clearAllRecords = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing records:', error);
    throw error;
  }
};

// 获取今日记录
export const getTodayRecords = async (): Promise<FoodRecord[]> => {
  try {
    const allRecords = await getFoodRecords();
    const today = new Date().toDateString();
    return allRecords.filter(record => {
      const recordDate = new Date(record.timestamp).toDateString();
      return recordDate === today;
    });
  } catch (error) {
    console.error('Error getting today records:', error);
    return [];
  }
};

// 计算今日总营养
export const getTodayNutrition = async () => {
  try {
    const todayRecords = await getTodayRecords();
    
    return todayRecords.reduce(
      (totals, record) => ({
        totalCalories: totals.totalCalories + record.nutrition.calories,
        totalProtein: totals.totalProtein + record.nutrition.protein,
        totalFat: totals.totalFat + record.nutrition.fat,
        totalCarbs: totals.totalCarbs + record.nutrition.carbohydrates,
      }),
      {
        totalCalories: 0,
        totalProtein: 0,
        totalFat: 0,
        totalCarbs: 0,
      }
    );
  } catch (error) {
    console.error('Error calculating today nutrition:', error);
    return {
      totalCalories: 0,
      totalProtein: 0,
      totalFat: 0,
      totalCarbs: 0,
    };
  }
};
