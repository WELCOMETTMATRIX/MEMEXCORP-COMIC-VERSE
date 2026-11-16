// @ts-nocheck

const roomfulSpaces = [
  {
    name: "MEMEXCORP Store",
    url: "https://beta.roomful.net/auth?callback=room%2F6q9h3qkwtx8bzf",
    description: "Official MEMEXCORP merchandise store! 🛍️",
    icon: "🏪",
    color: "from-green-600 to-emerald-600",
  },
  {
    name: "MEMEXCORP Island",
    url: "https://beta.roomful.net/auth?callback=room/t2zt3knr8zk8vk",
    description: "Tropical paradise island experience! 🏝️",
    icon: "🏝️",
    color: "from-blue-600 to-cyan-600",
  },
  {
    name: "MEMEXCORP Club",
    url: "https://beta.roomful.net/auth?callback=room/bk6gnxn7k5h599",
    description: "Exclusive member club hangout! 🎪",
    icon: "🎪",
    color: "from-purple-600 to-pink-600",
  },
  {
    name: "Relax Room",
    url: "https://beta.roomful.net/auth?callback=room%2F3dpvhq0vqhskzt",
    description: "Chill and relax with the community! 🧘‍♂️",
    icon: "🧘‍♂️",
    color: "from-indigo-600 to-purple-600",
  },
  {
    name: "Conference Room",
    url: "https://beta.roomful.net/auth?callback=room/s6s1q514r7mgzq",
    description: "Professional meetings and discussions! 💼",
    icon: "💼",
    color: "from-gray-600 to-slate-600",
  },
  {
    name: "Webinar Hall",
    url: "https://beta.roomful.net/auth?callback=room/v85vq9sw88k19m",
    description: "Educational webinars and presentations! 📚",
    icon: "📚",
    color: "from-orange-600 to-red-600",
  },
  {
    name: "News Center",
    url: "https://beta.roomful.net/auth?callback=room%2Fw46f5b8f60m8v9",
    description: "Latest MEMEXCORP news and updates! 📰",
    icon: "📰",
    color: "from-yellow-600 to-orange-600",
  },
  {
    name: "Casino",
    url: "https://beta.roomful.net/auth?callback=room%2F937z2c6tsf6p49",
    description: "Try your luck at the MEMEXCORP casino! 🎰",
    icon: "🎰",
    color: "from-red-600 to-pink-600",
  },
]

export function RoomfulCards() {
  return (
    <section className="py-20 px-4 bg-black/20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500 mb-4">
          🎮 VIRTUAL EXPERIENCES 🎮
        </h2>
        <p className="text-center text-gray-400 mb-12 text-lg">
          🔒 Public Access Required - External Authentication Needed
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roomfulSpaces.map((space, index) => (
            <div key={index} className="relative group">
              {/* Game-style card */}
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border-2 border-gray-700 hover:border-purple-500 transition-all duration-300 transform hover:scale-105 hover:rotate-1">
                {/* Card header */}
                <div
                  className={`w-full h-32 bg-gradient-to-br ${space.color} rounded-lg mb-4 flex items-center justify-center text-5xl shadow-lg relative overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-black/20"></div>
                  <span className="relative z-10">{space.icon}</span>

                  {/* Shine effect */}
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </div>

                {/* Card content */}
                <div className="text-center">
                  <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">{space.name}</h3>
                  <p className="text-gray-400 text-sm mb-4 h-12">{space.description}</p>

                  {/* Rarity indicator */}
                  <div className="flex justify-center mb-4">
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                      🌟 LEGENDARY
                    </span>
                  </div>

                  {/* Access button */}
                  <button
                    onClick={() => window.open(space.url, "_blank")}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
                  >
                    🔓 PUBLIC ACCESS
                  </button>
                </div>

                {/* Card border glow */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400 text-sm max-w-2xl mx-auto">
            ⚠️ These virtual experiences require external authentication through Roomful.net. Click "PUBLIC ACCESS" to be
            redirected to the authentication portal. Each space offers unique interactive experiences in the MEMEXCORP
            universe! 🌟
          </p>
        </div>
      </div>
    </section>
  )
}
