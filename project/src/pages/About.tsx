import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Globe, Lightbulb, Rocket, ArrowLeft } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Link 
          to="/" 
          className="inline-flex items-center text-gray-500 hover:text-blue-600 transition-colors font-medium"
        >
          <ArrowLeft className="mr-2 h-5 w-5" />
          Назад на главную
        </Link>
      </div>

      <section className="py-20 bg-blue-600 text-white text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Будущее NextStep</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto font-light">
            Мы — молодая команда из Кыргызстана, которая верит, что поиск образования должен быть простым и понятным.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Что мы строим?</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Наш проект родился из личной боли: каждый год тысячи выпускников в КР тратят месяцы на поиск информации. Мы планируем собрать все вузы, курсы и гранты в одном месте, чтобы помочь талантам находить свой путь быстрее.
            </p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-blue-50 p-2 rounded-lg text-blue-600">
                  <Lightbulb size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Идея</h4>
                  <p className="text-gray-600 text-sm">Создать умную базу данных с учетом порогов ОРТ и реальных условий зачисления.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-blue-50 p-2 rounded-lg text-blue-600">
                  <Globe size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Масштаб</h4>
                  <p className="text-gray-600 text-sm">В планах — подключение программ обмена и грантов Италии, Германии, Китая и Америки.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-6 text-gray-900 text-center">Наши планы на 2026</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  Запуск полной базы вузов Бишкека и Оша
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  Разработка AI-калькулятора шансов на бюджет
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  Формирование сообщества из 50 000 абитуриентов
                </li>
              </ul>
            </div>
            <Rocket className="absolute -bottom-10 -right-10 w-40 h-40 text-blue-100/50 -rotate-12" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-50 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">Присоединяйтесь к нам</h2>
          <p className="text-gray-600 text-lg mb-8">
            Мы только в начале пути. Если вы верите в доступное образование так же, как мы, следите за нашими обновлениями.
          </p><div className="flex justify-center gap-4">
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;