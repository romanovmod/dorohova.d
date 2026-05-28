import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';

export default function Dashboard() {
  const logos = [
    {
      name: 'Японский домик',
      image:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Sushi_platter.jpg/640px-Sushi_platter.jpg',
    },
    {
      name: 'Суши Маркет',
      image:
        'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Япончик',
      image:
        'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=1200&auto=format&fit=crop',
    },
  ];
  const restaurantData = [
    { name: 'Японский домик', value: 124 },
    { name: 'Суши маркет', value: 46 },
    { name: 'Япончик', value: 37 },
    { name: 'Экспресс Суши', value: 25 },
    { name: 'Зебры', value: 24 },
    { name: 'Суши мастер', value: 21 },
  ];

  const visitData = [
    { name: '1-2 раза/месяц', value: 264 },
    { name: 'Чаще 3 раз', value: 56 },
    { name: 'Каждый день', value: 29 },
  ];

  const priceData = [
    { price: 139, fair: 10, cheap: 57 },
    { price: 189, fair: 27, cheap: 15 },
    { price: 199, fair: 32, cheap: 14 },
    { price: 249, fair: 23, cheap: 6 },
    { price: 349, fair: 8, cheap: 8 },
  ];

  const factorsData = [
    { factor: 'Размер порции', value: 24 },
    { factor: 'Качество роллов', value: 22 },
    { factor: 'Сервис', value: 20 },
    { factor: 'Цена', value: 18 },
    { factor: 'Атмосфера', value: 16 },
  ];

  const satisfactionData = [
    { name: 'Полностью', value: 161 },
    { name: 'Скорее да', value: 157 },
    { name: 'Скорее нет', value: 24 },
    { name: 'Нет', value: 5 },
  ];

  const COLORS = ['#ff0080', '#7928ca', '#00e5ff', '#ffcc00'];

  return (
    <div className="min-h-screen bg-[#070b14] text-white p-6 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,0,128,0.25),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(0,229,255,0.2),transparent_35%),radial-gradient(circle_at_center,_rgba(121,40,202,0.2),transparent_40%)]" />

      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none bg-[url('https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center" />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-7xl mx-auto space-y-6 relative z-10"
      >
        <div className="bg-gradient-to-r from-[#1a0033]/90 via-[#110022]/90 to-[#001a2f]/90 backdrop-blur-2xl rounded-[32px] p-8 border border-zinc-700 shadow-2xl">
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
            <div>
              <p className="uppercase tracking-[0.3em] text-zinc-400 text-sm mb-3">
                АНАЛИТИКА СУШИ-РЫНКА
              </p>

              <h1 className="text-5xl font-black leading-tight">
                Дашборд рынка суши
              </h1>

              <p className="text-zinc-400 mt-4 max-w-2xl text-lg">
                Футуристическая аналитическая система исследования потребителей суши-ресторанов Омска.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 min-w-[320px] relative">
              <img
                src="https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=1200&auto=format&fit=crop"
                className="absolute -top-24 -right-12 w-56 opacity-30 rounded-full blur-sm"
              />
              <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-5 border border-pink-500/20 shadow-[0_0_40px_rgba(255,0,128,0.15)]">
                <p className="text-zinc-400 text-sm">Лидер рынка</p>
                <h2 className="text-2xl font-bold mt-2">Японский домик</h2>
                <span className="text-green-400 text-sm">124 упоминания</span>
              </div>

              <div className="bg-black/40 backdrop-blur rounded-3xl p-5 border border-zinc-700">
                <p className="text-zinc-400 text-sm">Средняя цена</p>
                <h2 className="text-2xl font-bold mt-2">199 ₽</h2>
                <span className="text-blue-400 text-sm">Оптимальная стоимость</span>
              </div>

              <div className="bg-black/40 backdrop-blur rounded-3xl p-5 border border-zinc-700">
                <p className="text-zinc-400 text-sm">Частота визитов</p>
                <h2 className="text-2xl font-bold mt-2">1-2 раза</h2>
                <span className="text-yellow-400 text-sm">264 респондента</span>
              </div>

              <div className="bg-black/40 backdrop-blur rounded-3xl p-5 border border-zinc-700">
                <p className="text-zinc-400 text-sm">Главный фактор</p>
                <h2 className="text-2xl font-bold mt-2">Размер порции</h2>
                <span className="text-pink-400 text-sm">24% важности</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {[
            ['Всего опрошено', '349', '+12%'],
            ['Удовлетворены сервисом', '318', '+18%'],
            ['Популярных брендов', '10+', '+4'],
            ['Рост интереса', '22%', '+6%'],
          ].map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-[#101827]/90 to-[#0b1220]/90 backdrop-blur-xl rounded-3xl p-6 border border-cyan-500/10 shadow-[0_0_40px_rgba(0,229,255,0.08)] hover:scale-[1.02] transition-all duration-300"
            >
              <p className="text-zinc-400 text-sm">{item[0]}</p>
              <h2 className="text-4xl font-black mt-3">{item[1]}</h2>
              <div className="mt-4 inline-flex bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-sm">
                {item[2]}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 bg-gradient-to-br from-[#101827]/90 to-[#0b1220]/90 backdrop-blur-xl rounded-[32px] p-6 border border-pink-500/10 shadow-[0_0_60px_rgba(255,0,128,0.08)]">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold">Популярность ресторанов</h3>
                <p className="text-zinc-400 mt-1">
                  Чаще всего посещаемые суши-рестораны
                </p>
              </div>
            </div>

            <div className="h-[380px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={restaurantData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                  <XAxis dataKey="name" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]} fill="#ff0080" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#111827] rounded-[32px] p-6 border border-zinc-800 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">Удовлетворенность</h3>

            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={satisfactionData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={110}
                    innerRadius={60}
                  >
                    {satisfactionData.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3 mt-4">
              {satisfactionData.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-black/30 rounded-2xl px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ background: COLORS[index % COLORS.length] }}
                    />
                    <span>{item.name}</span>
                  </div>
                  <span className="font-bold">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="bg-[#111827] rounded-[32px] p-6 border border-zinc-800 shadow-2xl">
            <div className="mb-6">
              <h3 className="text-2xl font-bold">Анализ цен</h3>
              <p className="text-zinc-400 mt-1">
                Восприятие стоимости роллов «Калифорния»
              </p>
            </div>

            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={priceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                  <XAxis dataKey="price" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip />
                  <Area type="monotone" dataKey="fair" stroke="#ff0080" fill="#ff0080" fillOpacity={0.4} />
                  <Area type="monotone" dataKey="cheap" stroke="#00e5ff" fill="#00e5ff" fillOpacity={0.2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#111827] rounded-[32px] p-6 border border-zinc-800 shadow-2xl">
            <div className="mb-6">
              <h3 className="text-2xl font-bold">Факторы выбора</h3>
              <p className="text-zinc-400 mt-1">
                Что влияет на выбор ресторана
              </p>
            </div>

            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={factorsData}>
                  <PolarGrid stroke="#444" />
                  <PolarAngleAxis dataKey="factor" stroke="#aaa" />
                  <PolarRadiusAxis stroke="#666" />
                  <Radar dataKey="value" fill="#7928ca" fillOpacity={0.7} stroke="#ff0080" />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 bg-[#111827] rounded-[32px] p-6 border border-zinc-800 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold">Поведение потребителей</h3>
                <p className="text-zinc-400 mt-1">
                  Частота посещения суши-ресторанов
                </p>
              </div>

              <button className="bg-gradient-to-r from-pink-500 to-cyan-400 text-black px-5 py-3 rounded-2xl font-bold hover:scale-105 transition shadow-[0_0_30px_rgba(255,0,128,0.4)]">
                Скачать отчёт
              </button>
            </div>

            <div className="space-y-5">
              {visitData.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-zinc-400">{item.value}</span>
                  </div>

                  <div className="w-full bg-zinc-800 rounded-full h-4 overflow-hidden">
                    <div
                      className="bg-white h-full rounded-full"
                      style={{ width: `${(item.value / 264) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
              {[
                'Люди чаще всего посещают суши-рестораны для общения с друзьями.',
                'Потребители чувствительны к размеру порции и качеству.',
                '199 ₽ — психологически комфортная цена покупки.',
              ].map((text, index) => (
                <div
                  key={index}
                  className="bg-black/30 rounded-3xl p-5 border border-zinc-800"
                >
                  <div className="text-3xl mb-3">🍣</div>
                  <p className="text-zinc-300 leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-b from-[#210033]/90 via-[#120022]/90 to-[#001122]/90 backdrop-blur-2xl rounded-[32px] p-6 border border-zinc-800 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">ИИ Аналитика</h3>
              <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                ОНЛАЙН
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: 'Рост популярности',
                  text: 'Сегмент суши продолжает активно расти среди молодежи.',
                },
                {
                  title: 'Главный фактор',
                  text: 'Размер порции важнее цены для большинства клиентов.',
                },
                {
                  title: 'Риск сегмента',
                  text: 'Цена выше 349 ₽ воспринимается как слишком высокая.',
                },
                {
                  title: 'Потенциал роста',
                  text: 'Высокая удовлетворенность создает потенциал повторных покупок.',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white/10 rounded-3xl p-5 border border-pink-500/10 backdrop-blur-xl hover:translate-x-1 transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-2xl bg-white text-black flex items-center justify-center font-bold">
                      ИИ
                    </div>
                    <h4 className="font-bold text-lg">{item.title}</h4>
                  </div>

                  <p className="text-zinc-400 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="relative overflow-hidden rounded-[40px] border border-cyan-400/20 bg-gradient-to-br from-[#120024]/90 to-[#00111f]/90 p-8 shadow-[0_0_80px_rgba(0,229,255,0.12)]">
            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center" />

            <div className="relative z-10">
              <div className="inline-flex px-4 py-2 rounded-full bg-pink-500/20 text-pink-300 text-sm mb-6 border border-pink-500/20">
                Нейросетевая аналитика
              </div>

              <h2 className="text-4xl font-black leading-tight mb-6">
                AI-прогноз спроса на суши в Омске
              </h2>

              <p className="text-zinc-300 text-lg leading-relaxed max-w-2xl">
                На основе поведения пользователей система прогнозирует рост
                доставки суши среди молодёжной аудитории на 18–26%.
              </p>

              <div className="grid grid-cols-3 gap-4 mt-8">
                {[
                  ['18%', 'Рост доставок'],
                  ['199 ₽', 'Идеальная цена'],
                  ['24%', 'Влияние порции'],
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-xl rounded-3xl p-5 border border-white/10"
                  >
                    <div className="text-3xl font-black text-cyan-300">
                      {item[0]}
                    </div>
                    <div className="text-zinc-400 mt-2 text-sm">
                      {item[1]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[40px] border border-pink-500/10 bg-gradient-to-br from-[#0f172a]/90 to-[#14001f]/90 p-8 shadow-[0_0_80px_rgba(255,0,128,0.12)] overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-black">Популярные бренды</h2>
                <p className="text-zinc-400 mt-2">
                  Молодёжные предпочтения
                </p>
              </div>

              <div className="px-4 py-2 rounded-full bg-cyan-400/20 text-cyan-300 text-sm border border-cyan-400/20">
                ТОП РЫНКА
              </div>
            </div>

            <div className="space-y-5">
              {logos.map((item, index) => (
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  key={index}
                  className="group relative overflow-hidden rounded-[30px] border border-white/10 h-44"
                >
                  <img
                    src={item.image}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                  <div className="absolute bottom-0 left-0 p-6">
                    <div className="text-2xl font-black">{item.name}</div>
                    <div className="text-zinc-300 mt-1">
                      Высокий уровень узнаваемости
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[40px] overflow-hidden border border-cyan-500/10 bg-gradient-to-r from-[#14001f]/90 via-[#0f172a]/90 to-[#001a2f]/90 p-10 shadow-[0_0_100px_rgba(0,229,255,0.08)]">
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl mb-5 border border-white/10 text-zinc-300">
                Интерактивная презентация
              </div>

              <h2 className="text-5xl font-black leading-tight mb-6">
                Будущее аналитики ресторанного рынка
              </h2>

              <p className="text-zinc-300 text-lg leading-relaxed">
                Дашборд объединяет визуализацию данных, AI-аналитику,
                поведенческие модели и современный UI уровня Power BI.
              </p>
            </div>

            <div className="relative w-full xl:w-[420px] h-[260px] rounded-[40px] overflow-hidden border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1563612116625-3012372fccce?q=80&w=1400&auto=format&fit=crop"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-6">
                <div className="text-3xl font-black">
                  Киберпанк стиль 🍣
                </div>

                <div className="text-zinc-300 mt-2">
                  Футуристическая презентация аналитики
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
