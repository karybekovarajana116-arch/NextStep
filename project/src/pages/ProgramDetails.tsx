import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, MapPin, Clock, DollarSign, GraduationCap, Calendar, CheckCircle } from 'lucide-react';
import { programs } from '../data/mockData';

export default function ProgramDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const program = programs.find((p) => p.id === Number(id));

  if (!program) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Программа не найдена
          </h2>
          <Link
            to="/programs"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Вернуться к списку программ
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    if (price === 0) return 'Бесплатно';
    return `${price.toLocaleString('ru-RU')} $`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">NextStep</span>
            </Link>
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">
                Главная
              </Link>
              <Link to="/programs" className="text-gray-700 hover:text-blue-600 font-medium">
                Программы
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6 font-medium"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Назад
        </button>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="relative h-64 sm:h-96">
            <img
              src={program.image}
              alt={program.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <div className="inline-block bg-white px-4 py-2 rounded-full text-sm font-semibold text-gray-700 mb-4">
                {program.level}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                {program.title}
              </h1>
              <div className="flex items-center text-white">
                <MapPin className="h-5 w-5 mr-2" />
                <span className="text-lg">{program.institution}</span>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center text-blue-600 mb-2">
                  <Star className="h-5 w-5 mr-2 fill-current" />
                  <span className="font-semibold">Рейтинг</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">
                  {program.rating}
                </div>
                <div className="text-sm text-gray-600">
                  {program.reviews} отзывов
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex items-center text-green-600 mb-2">
                  <DollarSign className="h-5 w-5 mr-2" />
                  <span className="font-semibold">Стоимость</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">
                  {formatPrice(program.price)}
                </div>
                <div className="text-sm text-gray-600">
                  за весь курс
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-4">
                <div className="flex items-center text-purple-600 mb-2">
                  <Clock className="h-5 w-5 mr-2" />
                  <span className="font-semibold">Длительность</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">
                  {program.duration}
                </div>
                <div className="text-sm text-gray-600">
                  {program.format}
                </div>
              </div>

              <div className="bg-orange-50 rounded-lg p-4">
                <div className="flex items-center text-orange-600 mb-2">
                  <Calendar className="h-5 w-5 mr-2" />
                  <span className="font-semibold">Начало</span>
                </div>
                <div className="text-lg font-bold text-gray-900">
                  {program.startDate}
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                О программе
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                {program.description}
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Направление
              </h2>
              <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium">
                {program.direction}
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Преимущества программы
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {program.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 bg-gray-50 rounded-lg p-4"
                  >
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200 pt-8">
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
               className="flex-1 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg shadow-lg hover:shadow-xl" 
               onClick={() => alert('Вы подали заявку! Ожидайте ответа')}>
                 Подать заявку
               </button>
                <button className="flex-1 bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors font-semibold text-lg">
                  Узнать больше
                </button>
              </div>
              <p className="text-center text-gray-500 text-sm mt-4">
                Нажимая на кнопку, вы соглашаетесь с условиями обработки персональных данных
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-xl shadow-md p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Похожие программы
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {programs
              .filter((p) => p.id !== program.id && p.direction === program.direction)
              .slice(0, 3)
              .map((similarProgram) => (
                <Link
                  key={similarProgram.id}
                  to={`/programs/${similarProgram.id}`}
                  className="group"
                >
                  <div className="relative h-40 rounded-lg overflow-hidden mb-3">
                    <img
                      src={similarProgram.image}
                      alt={similarProgram.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="font-bold text-gray-900 group-hover:text-blue-600 mb-2 line-clamp-2">
                    {similarProgram.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-1">
                    {similarProgram.institution}
                  </p>
                  <div className="flex items-center mt-2">
                    <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                    <span className="font-semibold text-gray-900 text-sm">
                      {similarProgram.rating}
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
