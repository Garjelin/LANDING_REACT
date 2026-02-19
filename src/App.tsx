function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900">
      {/* Декоративные элементы фона */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl" />
      </div>

      {/* Основной контент */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        {/* Логотип / Иконка */}
        <div className="mb-6 sm:mb-8">
          <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30 animate-pulse">
            <svg
              className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
        </div>

        {/* Заголовок */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4 sm:mb-6">
          <span className="bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
            Добро пожаловать
          </span>
        </h1>

        {/* Подзаголовок */}
        <p className="text-base sm:text-lg md:text-xl text-slate-400 text-center max-w-md sm:max-w-lg lg:max-w-2xl mb-8 sm:mb-10 leading-relaxed">
          Мы рады видеть вас здесь. Это начало чего-то удивительного — 
          исследуйте, создавайте и воплощайте идеи в реальность.
        </p>

        {/* Кнопки */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
          <button className="px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-500 hover:to-pink-500 transition-all duration-300 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-105 text-sm sm:text-base">
            Начать работу
          </button>
          <button className="px-6 py-3 sm:px-8 sm:py-4 bg-white/5 backdrop-blur-sm border border-white/10 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-sm sm:text-base">
            Узнать больше
          </button>
        </div>

        {/* Дополнительная информация */}
        <div className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 text-center">
          <div className="group">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2 group-hover:text-purple-400 transition-colors">
              100+
            </div>
            <div className="text-xs sm:text-sm text-slate-500">Проектов</div>
          </div>
          <div className="group">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2 group-hover:text-pink-400 transition-colors">
              50K
            </div>
            <div className="text-xs sm:text-sm text-slate-500">Пользователей</div>
          </div>
          <div className="group">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2 group-hover:text-indigo-400 transition-colors">
              99%
            </div>
            <div className="text-xs sm:text-sm text-slate-500">Довольных клиентов</div>
          </div>
        </div>
      </div>

      {/* Футер */}
      <footer className="absolute bottom-0 left-0 right-0 py-4 sm:py-6 text-center text-slate-600 text-xs sm:text-sm">
        © 2026 Ваша компания. Все права защищены.
      </footer>
    </div>
  );
}

export default App;
