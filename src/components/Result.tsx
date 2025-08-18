import { useState, useEffect } from 'react'
import { ResultProps, Progress } from '../types'

const Result: React.FC<ResultProps> = ({ 
  trainingData, 
  resultData, 
  onNextLevel, 
  onGoHome, 
  onUpdateProgress 
}) => {
  const [accuracy, setAccuracy] = useState(0)
  const [correctPieces, setCorrectPieces] = useState(0)
  const [totalPieces, setTotalPieces] = useState(0)
  const [showAnimation, setShowAnimation] = useState(false)

  useEffect(() => {
    if (trainingData && resultData) {
      // Use the result data passed from Training component
      setAccuracy(resultData.accuracy)
      setCorrectPieces(resultData.correctPieces)
      setTotalPieces(resultData.totalPieces)
      
      // Update progress
      updateProgress(resultData.accuracy, resultData.totalPieces)
      
      // Show animation after a short delay
      setTimeout(() => setShowAnimation(true), 500)
    }
  }, [trainingData, resultData])

  const updateProgress = (accuracy: number, totalPieces: number) => {
    const points = Math.round((accuracy / 100) * totalPieces * 10)
    const currentProgress = JSON.parse(localStorage.getItem('chessMemoryProgress') || '{}')
    
    let newStreak = currentProgress.streak || 0
    let newLevel = currentProgress.level || 1
    
    if (accuracy >= 80) {
      newStreak++
      if (newStreak >= 5) {
        newLevel++
        newStreak = 0
      }
    } else {
      newStreak = 0
    }
    
    const newProgress: Partial<Progress> = {
      points: (currentProgress.points || 0) + points,
      level: newLevel,
      streak: newStreak
    }
    
    onUpdateProgress(newProgress)
  }

  const handleNextLevel = () => {
    onNextLevel()
  }

  const handleGoHome = () => {
    onGoHome()
  }

  if (!trainingData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
          <h2 className="text-3xl font-bold text-white mb-6">No Training Data</h2>
          <button
            onClick={handleGoHome}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-2xl transition-all duration-300"
          >
            Go Home
          </button>
        </div>
      </div>
    )
  }

  const getAccuracyColor = (acc: number) => {
    if (acc >= 90) return 'from-green-400 to-emerald-500'
    if (acc >= 80) return 'from-blue-400 to-cyan-500'
    if (acc >= 70) return 'from-yellow-400 to-orange-500'
    return 'from-red-400 to-pink-500'
  }

  const getAccuracyMessage = (acc: number) => {
    if (acc >= 90) return '🎉 Outstanding! Perfect memory!'
    if (acc >= 80) return '🌟 Excellent! Great job!'
    if (acc >= 70) return '👍 Good! Keep practicing!'
    if (acc >= 60) return '📚 Fair! Room for improvement!'
    return '💪 Keep going! Practice makes perfect!'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center justify-center p-6">
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-8 text-center max-w-2xl w-full border border-white/20">
        <h2 className="text-4xl font-bold text-white mb-8">🎯 Training Result</h2>
        
        {/* Accuracy Display */}
        <div className={`mb-8 transition-all duration-1000 ${showAnimation ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}>
          <div className={`text-7xl font-bold mb-3 bg-gradient-to-r ${getAccuracyColor(accuracy)} bg-clip-text text-transparent`}>
            {accuracy}%
          </div>
          <div className="text-2xl text-gray-300 font-medium">
            Accuracy
          </div>
          <div className="text-lg text-gray-400 mt-2">
            {getAccuracyMessage(accuracy)}
          </div>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 backdrop-blur-sm rounded-2xl p-6 border border-green-400/30">
            <div className="text-3xl font-bold text-green-300 mb-2">✅ {correctPieces}</div>
            <div className="text-green-200 font-medium">Correct Pieces</div>
          </div>
          
          <div className="bg-gradient-to-br from-red-500/20 to-red-600/20 backdrop-blur-sm rounded-2xl p-6 border border-red-400/30">
            <div className="text-3xl font-bold text-red-300 mb-2">❌ {totalPieces - correctPieces}</div>
            <div className="text-red-200 font-medium">Wrong/Missing</div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="space-y-4">
          <button
            onClick={handleNextLevel}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 px-6 rounded-2xl text-xl transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            🚀 Next Level
          </button>
          
          <button
            onClick={handleGoHome}
            className="w-full bg-gradient-to-r from-gray-500 to-slate-600 hover:from-gray-600 hover:to-slate-700 text-white font-bold py-4 px-6 rounded-2xl text-xl transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            🏠 Go Home
          </button>
        </div>
        
        {/* Progress Message */}
        <div className="mt-8 text-lg text-gray-300 bg-white/10 rounded-2xl py-4 px-6">
          {accuracy >= 80 ? (
            <span className="text-green-300 font-semibold">🎯 Streak increased! Keep the momentum going!</span>
          ) : (
            <span className="text-orange-300 font-semibold">📚 Don't worry! Every attempt makes you stronger!</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default Result
