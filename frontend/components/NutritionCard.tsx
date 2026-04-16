import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface NutritionCardProps {
  nutrition: {
    calories: number;
    protein: number;
    fat: number;
    carbohydrates: number;
    fiber: number;
    sugar: number;
  };
  servingSize: string;
}

export const NutritionCard: React.FC<NutritionCardProps> = ({
  nutrition,
  servingSize,
}) => {
  const NutritionItem = ({ label, value, unit, color }: any) => (
    <View style={styles.nutritionItem}>
      <View style={[styles.nutritionDot, { backgroundColor: color }]} />
      <Text style={styles.nutritionLabel}>{label}</Text>
      <Text style={styles.nutritionValue}>
        {value}
        <Text style={styles.nutritionUnit}>{unit}</Text>
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.servingSize}>份量: {servingSize}</Text>
      
      <View style={styles.nutritionGrid}>
        <NutritionItem
          label="热量"
          value={nutrition.calories}
          unit="kcal"
          color="#FF6B6B"
        />
        <NutritionItem
          label="蛋白质"
          value={nutrition.protein}
          unit="g"
          color="#4ECDC4"
        />
        <NutritionItem
          label="脂肪"
          value={nutrition.fat}
          unit="g"
          color="#FFE66D"
        />
        <NutritionItem
          label="碳水"
          value={nutrition.carbohydrates}
          unit="g"
          color="#95E1D3"
        />
        <NutritionItem
          label="纤维"
          value={nutrition.fiber}
          unit="g"
          color="#DDA0DD"
        />
        <NutritionItem
          label="糖分"
          value={nutrition.sugar}
          unit="g"
          color="#F7DC6F"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  servingSize: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    textAlign: 'center',
  },
  nutritionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  nutritionItem: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    backgroundColor: '#f8f8f8',
    padding: 12,
    borderRadius: 10,
  },
  nutritionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  nutritionLabel: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  nutritionValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  nutritionUnit: {
    fontSize: 12,
    color: '#666',
    fontWeight: 'normal',
  },
});
