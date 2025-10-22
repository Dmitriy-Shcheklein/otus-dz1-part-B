# Dialog Service

Dialog Service для курса OTUS Highload Architect. Микросервис для управления диалогами между пользователями.

## Описание

Dialog Service предоставляет API для:
- Отправки сообщений между пользователями
- Получения истории диалогов
- Получения списка диалогов пользователя

## Технологии

- **Node.js** 18+
- **Express.js** - веб-фреймворк
- **PostgreSQL** - база данных
- **JWT** - аутентификация
- **Winston** - логирование
- **Docker** - контейнеризация

## Структура проекта

```
dialog-service/
├── src/
│   ├── config/
│   │   └── database.js          # Конфигурация БД
│   ├── controllers/
│   │   └── dialogController.js  # Контроллеры диалогов
│   ├── middleware/
│   │   ├── auth.js             # Аутентификация
│   │   ├── errorHandler.js     # Обработка ошибок
│   │   └── validation.js       # Валидация
│   ├── models/
│   │   ├── DialogMessage.js    # Модель сообщений
│   │   └── User.js             # Модель пользователей
│   ├── routes/
│   │   └── dialog.js           # Роуты диалогов
│   ├── utils/
│   │   └── logger.js           # Логгер
│   └── app.js                  # Главный файл приложения
├── database/
│   └── init.sql                # SQL скрипт инициализации
├── tests/                      # Тесты
├── docker-compose.yml          # Docker Compose
├── Dockerfile                  # Docker образ
├── package.json                # Зависимости
└── README.md                   # Документация
```

## API Endpoints

### Диалоги

- `POST /dialog/{user_id}/send` - Отправить сообщение пользователю
- `GET /dialog/{user_id}/list` - Получить диалог с пользователем
- `GET /dialog/list` - Получить список всех диалогов

### Служебные

- `GET /health` - Проверка здоровья сервиса
- `GET /` - Информация о сервисе

## Установка и запуск

### Локальная разработка

1. Клонируйте репозиторий
2. Установите зависимости:
   ```bash
   npm install
   ```

3. Создайте файл `.env` на основе `env.example`:
   ```bash
   cp env.example .env
   ```

4. Настройте переменные окружения в `.env`

5. Запустите PostgreSQL и создайте базу данных

6. Выполните SQL скрипт инициализации:
   ```bash
   psql -U postgres -d dialog_service -f database/init.sql
   ```

7. Запустите сервис:
   ```bash
   npm run dev
   ```

### Docker

1. Запустите с помощью Docker Compose:
   ```bash
   docker-compose up -d
   ```

2. Сервис будет доступен на `http://localhost:3001`

## Переменные окружения

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=dialog_service
DB_USER=postgres
DB_PASSWORD=password

# Server Configuration
PORT=3001
NODE_ENV=development

# JWT Secret
JWT_SECRET=your-secret-key-here

# Logging
LOG_LEVEL=info
```

## Примеры использования

### Отправка сообщения

```bash
curl -X POST http://localhost:3001/dialog/550e8400-e29b-41d4-a716-446655440002/send \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"text": "Привет! Как дела?"}'
```

### Получение диалога

```bash
curl -X GET http://localhost:3001/dialog/550e8400-e29b-41d4-a716-446655440002/list \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Получение списка диалогов

```bash
curl -X GET http://localhost:3001/dialog/list \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Логирование

Сервис использует Winston для логирования. Логи сохраняются в:
- `logs/error.log` - ошибки
- `logs/combined.log` - все логи

## Мониторинг

- Health check: `GET /health`
- Метрики доступны через логи


## Линтинг

```bash
# Проверка кода
npm run lint

# Автоисправление
npm run lint:fix
```

## Производительность

- Rate limiting: 100 запросов в 15 минут на IP
- Сжатие ответов
- Индексы БД для оптимизации запросов
- Connection pooling для PostgreSQL

## Безопасность

- Helmet.js для безопасности заголовков
- CORS настройки
- Валидация входных данных
- JWT аутентификация
- Rate limiting

## Лицензия

MIT
