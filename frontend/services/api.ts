// API服务配置
const API_BASE_URL = 'http://localhost:3000/api';

// 图像识别服务
export const analyzeFoodImage = async (imageUri: string) => {
  try {
    const formData = new FormData();
    
    // 将本地URI转换为Blob
    const response = await fetch(imageUri);
    const blob = await response.blob();
    
    formData.append('image', {
      uri: imageUri,
      type: blob.type || 'image/jpeg',
      name: 'food.jpg',
    } as any);

    const apiResponse = await fetch(`${API_BASE_URL}/analyze-food`, {
      method: 'POST',
      body: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    if (!apiResponse.ok) {
      const errorData = await apiResponse.json();
      throw new Error(errorData.error || 'Failed to analyze food');
    }

    return await apiResponse.json();
  } catch (error) {
    console.error('Error analyzing food image:', error);
    throw error;
  }
};

// 根据名称查询营养信息
export const getFoodByName = async (name: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}/food/${name}`);
    
    if (!response.ok) {
      throw new Error('Food not found');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching food:', error);
    throw error;
  }
};

// 健康检查
export const healthCheck = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    return await response.json();
  } catch (error) {
    console.error('Health check failed:', error);
    throw error;
  }
};
