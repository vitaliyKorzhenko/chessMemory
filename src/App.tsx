import { useState, useEffect } from 'react'
import Home from './components/Home'
import Training from './components/Training'
import Result from './components/Result'
import { Progress, TrainingData, ResultData } from './types'

function App() {
  const [currentScreen, setCurrentScreen] = useState<'home' | 'training' | 'result'>('home')
  const [progress, setProgress] = useState<Progress>({
    points: 0,
    level: 1,
    streak: 0
  })
  const [trainingData, setTrainingData] = useState<TrainingData | null>(null)
  const [resultData, setResultData] = useState<ResultData | null>(null)

  useEffect(() => {
    // Load progress from localStorage on app start
    const savedProgress = localStorage.getItem('chessMemoryProgress')
    if (savedProgress) {
      try {
        const parsed = JSON.parse(savedProgress)
        setProgress(parsed)
      } catch (error) {
        console.error('Failed to parse saved progress:', error)
      }
    }
  }, [])

  const updateProgress = (newProgress: Partial<Progress>) => {
    const updatedProgress = { ...progress, ...newProgress }
    setProgress(updatedProgress)
    localStorage.setItem('chessMemoryProgress', JSON.stringify(updatedProgress))
  }

  const startTraining = () => {
    setCurrentScreen('training')
  }

  const finishTraining = (data: TrainingData) => {
    setTrainingData(data)
    setCurrentScreen('result')
  }

  const showResult = (data: ResultData) => {
    setResultData(data)
    setCurrentScreen('result')
  }

  const goHome = () => {
    setCurrentScreen('home')
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <Home onStartTraining={startTraining} progress={progress} />
      case 'training':
        return <Training onFinish={finishTraining} onShowResult={showResult} />
      case 'result':
        return (
          <Result 
            trainingData={trainingData} 
            resultData={resultData}
            onNextLevel={() => setCurrentScreen('training')}
            onGoHome={goHome}
            onUpdateProgress={updateProgress}
          />
        )
      default:
        return <Home onStartTraining={startTraining} progress={progress} />
    }
  }

  return (
    <div className="min-h-screen">
      {renderScreen()}
    </div>
  )
}

export default App
