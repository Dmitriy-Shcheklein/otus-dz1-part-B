# OTUS Highload Architect Service

Сервис для регистрации пользователей на основе OpenAPI спецификации.

## Возможности

- Регистрация пользователей через эндпоинт `/user/register`
- Валидация входных данных
- Хеширование паролей
- Подключение к PostgreSQL
- Обработка ошибок согласно OpenAPI спецификации

## Установка и запуск

### Локальная разработка

1. Установите зависимости:
```bash
npm install
```

2. Настройте переменные окружения:
```bash
cp env.example .env
```

3. Запустите PostgreSQL (через Docker):
```bash
docker-compose up postgres -d
```

4. Инициализируйте базу данных:
```bash
psql -h localhost -U postgres -d otus_highload -f database/init.sql
```

5. Запустите приложение:
```bash
npm run dev
```

### Docker

Запуск всего стека:
```bash
docker-compose up
```

## API

### POST /user/register


## Структура проекта

```
src/
├── app.js              # Основной файл приложения
├── config/
│   └── database.js     # Конфигурация БД
├── middleware/
│   ├── errorHandler.js # Обработка ошибок
│   └── validation.js   # Валидация данных
├── models/
│   └── User.js         # Модель пользователя
└── routes/
    └── register.js     # Маршруты регистрации
```

## Технологии

- Node.js
- Express.js
- PostgreSQL
- bcrypt (хеширование паролей)
- Joi (валидация)
- Docker

