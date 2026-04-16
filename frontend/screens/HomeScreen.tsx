import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { analyzeFoodImage } from '../services/api';
import { saveFoodRecord, getTodayNutrition } from '../services/storage';
import { NutritionCard } from '../components/NutritionCard';

type RootStackParamList = {
  Home: undefined;
  Result: { result: any };
  History: undefined;
};

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const [todayNutrition, setTodayNutrition] = useState({
    totalCalories: 0,
    totalProtein: 0,
    totalFat: 0,
    totalCarbs: 0,
  });

  useEffect(() => {
    loadTodayNutrition();
  }, []);

  const loadTodayNutrition = async () => {
    const nutrition = await getTodayNutrition();
    setTodayNutrition(nutrition);
  };

  const requestCameraPermission = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    return status === 'granted';
  };

  const takePhoto = async () => {
    try {
      const hasPermission = await requestCameraPermission();
      if (!hasPermission) {
        Alert.alert('权限被拒绝', '需要相机权限才能拍照');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        await analyzeFood(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('错误', '拍照失败');
      console.error(error);
    }
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        await analyzeFood(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('错误', '选择图片失败');
      console.error(error);
    }
  };

  const analyzeFood = async (imageUri: string) => {
    setLoading(true);
    try {
      const result = await analyzeFoodImage(imageUri);
      
      // 保存到本地存储
      await saveFoodRecord(result);
      
      // 更新今日营养
      await loadTodayNutrition();
      
      // 导航到结果页
      navigation.navigate('Result', { result });
    } catch (error: any) {
      Alert.alert('识别失败', error.message || '无法识别食物，请重试');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B6B" />
        <Text style={styles.loadingText}>正在分析食物...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🍎 Food Tracker</Text>
        <Text style={styles.subtitle}>拍照识别食物营养信息</Text>
      </View>

      {/* 今日营养概览 */}
      <View style={styles.todaySection}>
        <Text style={styles.sectionTitle}>今日摄入</Text>
        <View style={styles.nutritionSummary}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{todayNutrition.totalCalories}</Text>
            <Text style={styles.summaryLabel}>卡路里</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{todayNutrition.totalProtein}g</Text>
            <Text style={styles.summaryLabel}>蛋白质</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{todayNutrition.totalFat}g</Text>
            <Text style={styles.summaryLabel}>脂肪</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{todayNutrition.totalCarbs}g</Text>
            <Text style={styles.summaryLabel}>碳水</Text>
          </View>
        </View>
      </View>

      {/* 操作按钮 */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.primaryButton} onPress={takePhoto}>
          <Text style={styles.buttonText}>📷 拍照识别</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={pickImage}>
          <Text style={styles.secondaryButtonText}>🖼️ 从相册选择</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tertiaryButton}
          onPress={() => navigation.navigate('History')}
        >
          <Text style={styles.tertiaryButtonText}>📋 查看历史记录</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#FF6B6B',
    padding: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  todaySection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  nutritionSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryItem: {
    alignItems: 'center',
    flex: 1,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 5,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#666',
  },
  actionButtons: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  primaryButton: {
    backgroundColor: '#FF6B6B',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  secondaryButton: {
    backgroundColor: '#4ECDC4',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#4ECDC4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  tertiaryButton: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  tertiaryButtonText: {
    color: '#333',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: '#666',
  },
});
