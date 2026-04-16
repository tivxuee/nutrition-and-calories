import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { getFoodRecords, deleteFoodRecord, clearAllRecords } from '../services/storage';

type RootStackParamList = {
  Home: undefined;
  Result: { result: any };
  History: undefined;
};

type HistoryScreenNavigationProp = StackNavigationProp<RootStackParamList, 'History'>;

interface Props {
  navigation: HistoryScreenNavigationProp;
}

export const HistoryScreen: React.FC<Props> = ({ navigation }) => {
  const [records, setRecords] = useState<any[]>([]);

  useEffect(() => {
    loadRecords();
    const unsubscribe = navigation.addListener('focus', () => {
      loadRecords();
    });

    return unsubscribe;
  }, [navigation]);

  const loadRecords = async () => {
    const allRecords = await getFoodRecords();
    setRecords(allRecords);
  };

  const handleDelete = async (id: string) => {
    Alert.alert(
      '删除记录',
      '确定要删除这条记录吗？',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '删除',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteFoodRecord(id);
              await loadRecords();
              Alert.alert('成功', '记录已删除');
            } catch (error) {
              Alert.alert('错误', '删除失败');
            }
          },
        },
      ]
    );
  };

  const handleClearAll = async () => {
    Alert.alert(
      '清空所有记录',
      '确定要清空所有历史记录吗？此操作不可撤销。',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '清空',
          style: 'destructive',
          onPress: async () => {
            try {
              await clearAllRecords();
              await loadRecords();
              Alert.alert('成功', '所有记录已清空');
            } catch (error) {
              Alert.alert('错误', '清空失败');
            }
          },
        },
      ]
    );
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const today = new Date();
    const isToday =
      date.toDateString() === today.toDateString();
    
    if (isToday) {
      return `今天 ${date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`;
    }
    
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (records.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>📷</Text>
        <Text style={styles.emptyTitle}>还没有记录</Text>
        <Text style={styles.emptyText}>开始拍照记录你的食物吧！</Text>
        <TouchableOpacity
          style={styles.emptyButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.emptyButtonText}>去拍照</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📋 历史记录</Text>
        <TouchableOpacity style={styles.clearButton} onPress={handleClearAll}>
          <Text style={styles.clearButtonText}>清空全部</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.recordList}>
        {records.map((record) => (
          <TouchableOpacity
            key={record.id}
            style={styles.recordItem}
            onPress={() => navigation.navigate('Result', { result: record })}
            onLongPress={() => handleDelete(record.id)}
          >
            <Image source={{ uri: record.image_url }} style={styles.recordImage} />
            
            <View style={styles.recordInfo}>
              <Text style={styles.recordName}>{record.name}</Text>
              <Text style={styles.recordDate}>{formatDate(record.timestamp)}</Text>
              
              <View style={styles.recordNutrition}>
                <View style={styles.nutritionTag}>
                  <Text style={styles.nutritionTagText}>
                    {record.nutrition.calories} kcal
                  </Text>
                </View>
                <View style={styles.nutritionTag}>
                  <Text style={styles.nutritionTagText}>
                    蛋白质 {record.nutrition.protein}g
                  </Text>
                </View>
                <View style={styles.nutritionTag}>
                  <Text style={styles.nutritionTagText}>
                    脂肪 {record.nutrition.fat}g
                  </Text>
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => handleDelete(record.id)}
            >
              <Text style={styles.deleteButtonText}>🗑️</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  clearButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: '#FFF3E0',
    borderRadius: 8,
  },
  clearButtonText: {
    color: '#FF9800',
    fontWeight: '600',
  },
  recordList: {
    flex: 1,
    padding: 20,
  },
  recordItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  recordImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  recordInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  recordName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  recordDate: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  recordNutrition: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  nutritionTag: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  nutritionTagText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  deleteButton: {
    alignSelf: 'center',
    padding: 8,
  },
  deleteButtonText: {
    fontSize: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#fff',
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  emptyButton: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  emptyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
