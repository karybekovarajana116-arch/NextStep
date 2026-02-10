export interface Program {
  id: number;
  title: string;
  institution: string;
  level: string;
  direction: string;
  format: string;
  price: number;
  duration: string;
  description: string;
  image: string;
  rating: number;
  reviews: number;
  features: string[];
  startDate: string;
}

export const programs: Program[] = [
  {
    id: 1,
    title: 'Прикладная информатика',
    institution: 'МГУ имени М.В. Ломоносова',
    level: 'Бакалавриат',
    direction: 'IT и программирование',
    format: 'Очная',
    price: 0,
    duration: '4 года',
    description: 'Программа готовит специалистов в области разработки программного обеспечения, баз данных и информационных систем. Изучаются алгоритмы, структуры данных, современные языки программирования.',
    image: 'https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.9,
    reviews: 234,
    features: ['Практика в крупных IT-компаниях', 'Международные стажировки', 'Современное оборудование'],
    startDate: '1 сентября 2024'
  },
  {
    id: 2,
    title: 'Fullstack разработчик',
    institution: 'Яндекс Практикум',
    level: 'Курсы',
    direction: 'IT и программирование',
    format: 'Онлайн',
    price: 120000,
    duration: '10 месяцев',
    description: 'Научитесь создавать веб-приложения с нуля: от верстки до развертывания на сервере. React, Node.js, базы данных, работа с API.',
    image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.8,
    reviews: 1567,
    features: ['Проекты в портфолио', 'Гарантия трудоустройства', 'Поддержка наставника'],
    startDate: 'Старт в любое время'
  },
  {
    id: 3,
    title: 'Менеджмент',
    institution: 'НИУ ВШЭ',
    level: 'Магистратура',
    direction: 'Бизнес и управление',
    format: 'Очная',
    price: 450000,
    duration: '2 года',
    description: 'Углубленная программа для подготовки управленцев высшего звена. Стратегический менеджмент, финансы, маркетинг, управление проектами.',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.7,
    reviews: 189,
    features: ['Преподаватели-практики', 'Бизнес-кейсы', 'Нетворкинг'],
    startDate: '1 сентября 2024'
  },
  {
    id: 4,
    title: 'Графический дизайн',
    institution: 'Skillbox',
    level: 'Курсы',
    direction: 'Дизайн',
    format: 'Онлайн',
    price: 85000,
    duration: '12 месяцев',
    description: 'Создавайте визуальные концепции, логотипы, фирменный стиль. Работа в Photoshop, Illustrator, Figma. От теории цвета до готовых проектов.',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.6,
    reviews: 892,
    features: ['Реальные проекты', 'Диплом', 'Помощь в трудоустройстве'],
    startDate: 'Гибкий график'
  },
  {
    id: 5,
    title: 'Экономика',
    institution: 'СПбГУ',
    level: 'Бакалавриат',
    direction: 'Бизнес и управление',
    format: 'Очная',
    price: 0,
    duration: '4 года',
    description: 'Фундаментальная экономическая подготовка: микро- и макроэкономика, эконометрика, финансы, международная экономика.',
    image: 'https://images.pexels.com/photos/95916/pexels-photo-95916.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.8,
    reviews: 312,
    features: ['Двойной диплом', 'Обмен с зарубежными вузами', 'Научная работа'],
    startDate: '1 сентября 2024'
  },
  {
    id: 6,
    title: 'Data Science',
    institution: 'GeekBrains',
    level: 'Курсы',
    direction: 'IT и программирование',
    format: 'Онлайн',
    price: 95000,
    duration: '8 месяцев',
    description: 'Машинное обучение, анализ данных, нейронные сети. Python, библиотеки для ML, работа с большими данными.',
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.5,
    reviews: 674,
    features: ['Практика на реальных датасетах', 'Сертификат', 'Карьерная поддержка'],
    startDate: 'Ежемесячный набор'
  },
  {
    id: 7,
    title: 'Лечебное дело',
    institution: 'Первый МГМУ им. И.М. Сеченова',
    level: 'Специалитет',
    direction: 'Медицина',
    format: 'Очная',
    price: 0,
    duration: '6 лет',
    description: 'Подготовка врачей общей практики. Анатомия, физиология, патология, клиническая медицина, хирургия.',
    image: 'https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.9,
    reviews: 421,
    features: ['Практика в клиниках', 'Современное оборудование', 'Международное признание'],
    startDate: '1 сентября 2024'
  },
  {
    id: 8,
    title: 'UX/UI дизайн',
    institution: 'Нетология',
    level: 'Курсы',
    direction: 'Дизайн',
    format: 'Онлайн',
    price: 78000,
    duration: '7 месяцев',
    description: 'Проектирование пользовательских интерфейсов, прототипирование, тестирование. Figma, Sketch, создание дизайн-систем.',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.7,
    reviews: 1123,
    features: ['Портфолио из 5 проектов', 'Менторство', 'Стажировка'],
    startDate: 'Открыт набор'
  },
  {
    id: 9,
    title: 'Психология',
    institution: 'МГППУ',
    level: 'Бакалавриат',
    direction: 'Гуманитарные науки',
    format: 'Очно-заочная',
    price: 180000,
    duration: '4.5 года',
    description: 'Общая, возрастная, клиническая психология. Методы психодиагностики, консультирования, психотерапии.',
    image: 'https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.6,
    reviews: 267,
    features: ['Практика в психологических центрах', 'Супервизия', 'Научные исследования'],
    startDate: '1 сентября 2024'
  },
  {
    id: 10,
    title: 'Интернет-маркетинг',
    institution: 'TexTerra',
    level: 'Курсы',
    direction: 'Маркетинг',
    format: 'Онлайн',
    price: 65000,
    duration: '5 месяцев',
    description: 'SEO, контекстная реклама, SMM, email-маркетинг, аналитика. Полный цикл digital-продвижения.',
    image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.5,
    reviews: 543,
    features: ['Реальные кейсы', 'Сертификат', 'Доступ к материалам навсегда'],
    startDate: 'Каждый месяц'
  },
  {
    id: 11,
    title: 'Юриспруденция',
    institution: 'МГЮА имени О.Е. Кутафина',
    level: 'Специалитет',
    direction: 'Право',
    format: 'Очная',
    price: 0,
    duration: '5 лет',
    description: 'Гражданское, уголовное, административное право. Подготовка юристов широкого профиля для работы в различных отраслях.',
    image: 'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.8,
    reviews: 389,
    features: ['Юридическая клиника', 'Практика в судах', 'Международные программы'],
    startDate: '1 сентября 2024'
  },
  {
    id: 12,
    title: 'Frontend разработчик',
    institution: 'HTML Academy',
    level: 'Курсы',
    direction: 'IT и программирование',
    format: 'Онлайн',
    price: 55000,
    duration: '6 месяцев',
    description: 'HTML, CSS, JavaScript, React. Адаптивная верстка, работа с API, современные инструменты разработки.',
    image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.7,
    reviews: 2134,
    features: ['Интерактивные задания', 'Код-ревью', 'Помощь в трудоустройстве'],
    startDate: 'Гибкий старт'
  }
];

export const levels = ['Все', 'Бакалавриат', 'Магистратура', 'Специалитет', 'Курсы'];
export const directions = ['Все', 'IT и программирование', 'Бизнес и управление', 'Дизайн', 'Медицина', 'Гуманитарные науки', 'Маркетинг', 'Право'];
export const formats = ['Все', 'Очная', 'Очно-заочная', 'Онлайн'];
