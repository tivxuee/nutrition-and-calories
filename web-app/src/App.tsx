import { useState, useRef } from 'react'
import './App.css'

// 食物营养数据类型
interface NutritionInfo {
  name: string
  calories: number
  protein: number
  fat: number
  carbs: number
  fiber: number
  sugar: number
  servingSize: string
  confidence: number
}

// 历史记录类型
interface HistoryRecord {
  id: string
  imageUrl: string
  nutrition: NutritionInfo
  timestamp: string
}

// 演示数据
const DEMO_FOODS: NutritionInfo[] = [
  { name: '苹果', calories: 52, protein: 0.3, fat: 0.2, carbs: 14, fiber: 2.4, sugar: 10, servingSize: '100g', confidence: 0.92 },
  { name: '香蕉', calories: 89, protein: 1.1, fat: 0.3, carbs: 23, fiber: 2.6, sugar: 12, servingSize: '100g', confidence: 0.88 },
  { name: '白米饭', calories: 130, protein: 2.7, fat: 0.3, carbs: 28, fiber: 0.4, sugar: 0, servingSize: '100g', confidence: 0.95 },
  { name: '鸡胸肉', calories: 165, protein: 31, fat: 3.6, carbs: 0, fiber: 0, sugar: 0, servingSize: '100g', confidence: 0.90 },
  { name: '牛肉', calories: 250, protein: 26, fat: 15, carbs: 0, fiber: 0, sugar: 0, servingSize: '100g', confidence: 0.87 },
  { name: '鸡蛋', calories: 143, protein: 12.6, fat: 9.5, carbs: 0.7, fiber: 0, sugar: 0.4, servingSize: '100g', confidence: 0.96 },
  { name: '蔬菜沙拉', calories: 45, protein: 2, fat: 0.4, carbs: 8, fiber: 3, sugar: 4, servingSize: '100g', confidence: 0.82 },
  { name: '三明治', calories: 250, protein: 10, fat: 8, carbs: 35, fiber: 2, sugar: 5, servingSize: '150g', confidence: 0.85 },
  { name: '牛奶', calories: 61, protein: 3.2, fat: 3.3, carbs: 4.8, fiber: 0, sugar: 5.1, servingSize: '100ml', confidence: 0.93 },
  { name: '面条', calories: 138, protein: 5, fat: 0.9, carbs: 28, fiber: 1.8, sugar: 0.5, servingSize: '100g', confidence: 0.89 },
]

type PageType = 'home' | 'result' | 'history'

function App() {
  const [page, setPage] = useState<PageType>('home')
  const [currentResult, setCurrentResult] = useState<NutritionInfo | null>(null)
  const [currentImage, setCurrentImage] = useState<string>('')
  const [history, setHistory] = useState<HistoryRecord[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedHistory, setSelectedHistory] = useState<HistoryRecord | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // 处理图片选择，调用后端或演示数据
  const analyzeImage = async (imageDataUrl: string) => {
    setLoading(true)
    setCurrentImage(imageDataUrl)

    try {
      // 尝试调用真实后端
      const blob = await fetch(imageDataUrl).then(r => r.blob())
      const formData = new FormData()
      formData.append('image', blob, 'food.jpg')

      const response = await fetch('http://localhost:3000/api/analyze-food', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setCurrentResult(data.data)
          setPage('result')
          setLoading(false)
          return
        }
      }
    } catch (e) {
      // 后端不可用时使用演示数据
    }

    // 使用演示数据
    await new Promise(resolve => setTimeout(resolve, 1500))
    const randomFood = DEMO_FOODS[Math.floor(Math.random() * DEMO_FOODS.length)]
    setCurrentResult(randomFood)
    setPage('result')
    setLoading(false)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      analyzeImage(ev.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  const saveRecord = () => {
    if (!currentResult) return
    const record: HistoryRecord = {
      id: Date.now().toString(),
      imageUrl: currentImage,
      nutrition: currentResult,
      timestamp: new Date().toLocaleString('zh-CN'),
    }
    setHistory(prev => [record, ...prev])
    alert(`✅ 已保存：${currentResult.name}`)
  }

  const deleteRecord = (id: string) => {
    setHistory(prev => prev.filter(r => r.id !== id))
    setSelectedHistory(null)
  }

  const todayCalories = history
    .filter(r => r.timestamp.includes(new Date().toLocaleDateString('zh-CN')))
    .reduce((sum, r) => sum + r.nutrition.calories, 0)

  const todayProtein = history
    .filter(r => r.timestamp.includes(new Date().toLocaleDateString('zh-CN')))
    .reduce((sum, r) => sum + r.nutrition.protein, 0)

  // ================== 首页 ==================
  const HomePage = () => (
    <div className="page">
      <div className="header">
        <span className="header-icon">🍎</span>
        <h1>食物营养追踪</h1>
        <p className="header-sub">拍照识别食物热量</p>
      </div>

      {/* 今日统计 */}
      <div className="stats-grid">
        <div className="stat-card calories">
          <div className="stat-value">{todayCalories}</div>
          <div className="stat-label">今日热量 (kcal)</div>
        </div>
        <div className="stat-card protein">
          <div className="stat-value">{todayProtein.toFixed(1)}</div>
          <div className="stat-label">今日蛋白质 (g)</div>
        </div>
        <div className="stat-card records">
          <div className="stat-value">{history.length}</div>
          <div className="stat-label">记录总数</div>
        </div>
      </div>

      {/* 上传区域 */}
      <div className="upload-section">
        <div
          className="upload-area"
          onClick={() => fileInputRef.current?.click()}
        >
          {loading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>AI 正在识别食物...</p>
            </div>
          ) : (
            <>
              <div className="upload-icon">📷</div>
              <p className="upload-title">点击上传食物图片</p>
              <p className="upload-sub">支持 JPG、PNG、WEBP 格式</p>
              <button className="btn-primary">选择图片</button>
            </>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
      </div>

      {/* 历史记录按钮 */}
      {history.length > 0 && (
        <button className="btn-secondary" onClick={() => setPage('history')}>
          📋 查看历史记录 ({history.length} 条)
        </button>
      )}

      {/* 最近记录预览 */}
      {history.length > 0 && (
        <div className="recent-section">
          <h3>最近记录</h3>
          {history.slice(0, 3).map(record => (
            <div
              key={record.id}
              className="recent-item"
              onClick={() => { setSelectedHistory(record); setPage('history') }}
            >
              <div className="recent-food">{record.nutrition.name}</div>
              <div className="recent-cal">{record.nutrition.calories} kcal</div>
              <div className="recent-time">{record.timestamp}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )

  // ================== 结果页 ==================
  const ResultPage = () => (
    <div className="page">
      <div className="result-header">
        <button className="btn-back" onClick={() => setPage('home')}>← 返回</button>
        <h2>识别结果</h2>
      </div>

      {currentImage && (
        <div className="result-image-wrap">
          <img src={currentImage} alt="食物" className="result-image" />
        </div>
      )}

      {currentResult && (
        <>
          <div className="food-name-card">
            <div className="food-name">{currentResult.name}</div>
            <div className="confidence">
              识别置信度：{(currentResult.confidence * 100).toFixed(0)}%
            </div>
            <div className="serving">每份：{currentResult.servingSize}</div>
          </div>

          {/* 主要营养 */}
          <div className="main-nutrition">
            <div className="main-nut-item calories">
              <div className="main-nut-value">{currentResult.calories}</div>
              <div className="main-nut-label">热量 kcal</div>
            </div>
            <div className="main-nut-item protein">
              <div className="main-nut-value">{currentResult.protein}g</div>
              <div className="main-nut-label">蛋白质</div>
            </div>
            <div className="main-nut-item fat">
              <div className="main-nut-value">{currentResult.fat}g</div>
              <div className="main-nut-label">脂肪</div>
            </div>
            <div className="main-nut-item carbs">
              <div className="main-nut-value">{currentResult.carbs}g</div>
              <div className="main-nut-label">碳水</div>
            </div>
          </div>

          {/* 进度条 */}
          <div className="nutrition-bars">
            <div className="bar-item">
              <span>蛋白质</span>
              <div className="bar-track">
                <div className="bar-fill protein" style={{ width: `${Math.min(currentResult.protein * 2, 100)}%` }}></div>
              </div>
              <span>{currentResult.protein}g</span>
            </div>
            <div className="bar-item">
              <span>脂肪</span>
              <div className="bar-track">
                <div className="bar-fill fat" style={{ width: `${Math.min(currentResult.fat * 3, 100)}%` }}></div>
              </div>
              <span>{currentResult.fat}g</span>
            </div>
            <div className="bar-item">
              <span>碳水</span>
              <div className="bar-track">
                <div className="bar-fill carbs" style={{ width: `${Math.min(currentResult.carbs * 2, 100)}%` }}></div>
              </div>
              <span>{currentResult.carbs}g</span>
            </div>
            <div className="bar-item">
              <span>纤维</span>
              <div className="bar-track">
                <div className="bar-fill fiber" style={{ width: `${Math.min(currentResult.fiber * 10, 100)}%` }}></div>
              </div>
              <span>{currentResult.fiber}g</span>
            </div>
            <div className="bar-item">
              <span>糖分</span>
              <div className="bar-track">
                <div className="bar-fill sugar" style={{ width: `${Math.min(currentResult.sugar * 5, 100)}%` }}></div>
              </div>
              <span>{currentResult.sugar}g</span>
            </div>
          </div>

          <div className="result-actions">
            <button className="btn-primary" onClick={saveRecord}>💾 保存记录</button>
            <button className="btn-secondary" onClick={() => setPage('home')}>继续识别</button>
          </div>
        </>
      )}
    </div>
  )

  // ================== 历史页 ==================
  const HistoryPage = () => (
    <div className="page">
      <div className="result-header">
        <button className="btn-back" onClick={() => { setPage('home'); setSelectedHistory(null) }}>← 返回</button>
        <h2>历史记录 ({history.length})</h2>
      </div>

      {history.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <p>暂无记录</p>
          <button className="btn-primary" onClick={() => setPage('home')}>去拍照识别</button>
        </div>
      ) : selectedHistory ? (
        // 详情视图
        <div>
          <button className="btn-back-small" onClick={() => setSelectedHistory(null)}>← 返回列表</button>
          <div className="result-image-wrap">
            <img src={selectedHistory.imageUrl} alt="食物" className="result-image" />
          </div>
          <div className="food-name-card">
            <div className="food-name">{selectedHistory.nutrition.name}</div>
            <div className="serving">记录时间：{selectedHistory.timestamp}</div>
          </div>
          <div className="main-nutrition">
            <div className="main-nut-item calories">
              <div className="main-nut-value">{selectedHistory.nutrition.calories}</div>
              <div className="main-nut-label">热量 kcal</div>
            </div>
            <div className="main-nut-item protein">
              <div className="main-nut-value">{selectedHistory.nutrition.protein}g</div>
              <div className="main-nut-label">蛋白质</div>
            </div>
            <div className="main-nut-item fat">
              <div className="main-nut-value">{selectedHistory.nutrition.fat}g</div>
              <div className="main-nut-label">脂肪</div>
            </div>
            <div className="main-nut-item carbs">
              <div className="main-nut-value">{selectedHistory.nutrition.carbs}g</div>
              <div className="main-nut-label">碳水</div>
            </div>
          </div>
          <button
            className="btn-danger"
            onClick={() => deleteRecord(selectedHistory.id)}
          >
            🗑️ 删除记录
          </button>
        </div>
      ) : (
        // 列表视图
        <div className="history-list">
          {history.map(record => (
            <div key={record.id} className="history-item" onClick={() => setSelectedHistory(record)}>
              <img src={record.imageUrl} alt="食物" className="history-thumb" />
              <div className="history-info">
                <div className="history-name">{record.nutrition.name}</div>
                <div className="history-time">{record.timestamp}</div>
                <div className="history-tags">
                  <span className="tag calories">{record.nutrition.calories} kcal</span>
                  <span className="tag protein">蛋白质 {record.nutrition.protein}g</span>
                  <span className="tag fat">脂肪 {record.nutrition.fat}g</span>
                </div>
              </div>
              <span className="history-arrow">›</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <div className="app-container">
      <div className="phone-frame">
        {page === 'home' && <HomePage />}
        {page === 'result' && <ResultPage />}
        {page === 'history' && <HistoryPage />}

        {/* 底部导航 */}
        <div className="bottom-nav">
          <button
            className={`nav-item ${page === 'home' ? 'active' : ''}`}
            onClick={() => setPage('home')}
          >
            <span>🏠</span>
            <span>首页</span>
          </button>
          <button
            className={`nav-item ${page === 'history' ? 'active' : ''}`}
            onClick={() => setPage('history')}
          >
            <span>📋</span>
            <span>记录</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
