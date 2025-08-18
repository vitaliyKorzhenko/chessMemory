import { ProgressBarProps } from '../types'

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  const maxPoints = progress.level * 100
  const percentage = Math.min((progress.points / maxPoints) * 100, 100)

  return (
    <div className="mt-8">
      <div className="flex justify-between text-sm text-gray-300 mb-3">
        <span className="font-medium">Progress to next level</span>
        <span className="font-bold text-white">{Math.round(percentage)}%</span>
      </div>
      
      <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-full transition-all duration-700 ease-out shadow-lg"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      
      <div className="text-sm text-gray-400 mt-2 text-center">
        {progress.points} / {maxPoints} points
      </div>
    </div>
  )
}

export default ProgressBar
