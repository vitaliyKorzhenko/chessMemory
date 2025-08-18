import ProgressBar from './ProgressBar'
import { HomeProps } from '../types'

const Home: React.FC<HomeProps> = ({ onStartTraining, progress }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-8 text-center border border-white/20">
          <div className="mb-8">
            <h1 className="text-6xl font-bold text-white mb-4 bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              Chess Memory Trainer
            </h1>
            
            <p className="text-xl text-gray-200 leading-relaxed max-w-lg mx-auto">
              Memorize chess positions and recreate them to improve your visual memory and pattern recognition skills.
            </p>
          </div>

          <button
            onClick={onStartTraining}
            className="group relative inline-flex items-center justify-center px-8 py-4 text-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 mb-12"
          >
            <span className="mr-2">🎯</span>
            Start Training
            <span className="ml-2">🚀</span>
          </button>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur-sm rounded-2xl p-6 border border-blue-400/30">
              <div className="text-4xl font-bold text-blue-300 mb-2">{progress.points}</div>
              <div className="text-blue-200 font-medium">Points</div>
            </div>
            
            <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 backdrop-blur-sm rounded-2xl p-6 border border-green-400/30">
              <div className="text-4xl font-bold text-green-300 mb-2">{progress.level}</div>
              <div className="text-green-200 font-medium">Level</div>
            </div>
            
            <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 backdrop-blur-sm rounded-2xl p-6 border border-orange-400/30">
              <div className="text-4xl font-bold text-orange-300 mb-2">{progress.streak}</div>
              <div className="text-orange-200 font-medium">Streak</div>
            </div>
          </div>

          <ProgressBar progress={progress} />
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-pink-500/30 to-purple-500/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-br from-blue-500/30 to-cyan-500/30 rounded-full blur-3xl"></div>
      </div>
    </div>
  )
}

export default Home
