# OTUS Highload Architect - Dialog Service with Proxy Architecture

## 🎯 Project Overview

This project demonstrates the implementation of a **microservices architecture** where a **monolith application** acts as a proxy to a **dialog service microservice**. The key feature is that **old API endpoints continue to work** while being **served by the new microservice** through transparent proxying.

## 🏗️ Architecture

```
Client → monolith-app:3000 → dialog-service:3001
                ↓                    ↓
        postgres_monolith    postgres_dialog
        (port 5432)          (port 5433)
        monolith_app DB      dialog_service DB
```

### Key Components

- **Monolith App** (Port 3000): Main entry point, authentication, and proxy
- **Dialog Service** (Port 3001): Dedicated microservice for message handling
- **PostgreSQL Monolith DB** (Port 5432): Users, posts, and core data
- **PostgreSQL Dialog DB** (Port 5433): Dialog messages and related data

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose
- Node.js 16+ (for local development)

### Running with Docker

```bash
# Clone the repository
git clone https://github.com/Dmitriy-Shcheklein/otus-dz1-part-B.git
cd otus-dz1-part-B

# Start all services
docker-compose up --build -d

# Check status
docker ps
```

### Services

- **Monolith App**: http://localhost:3000
- **Dialog Service**: http://localhost:3001
- **PostgreSQL Monolith**: localhost:5432
- **PostgreSQL Dialog**: localhost:5433

## 📊 API Endpoints

### Dialog API (Through Monolith Proxy)

- `POST /dialog/{user_id}/send` - Send message
- `GET /dialog/{user_id}/list` - Get dialog messages
- `GET /dialog/list` - Get list of all dialogs

### Health Checks

- `GET /health` - Monolith app health
- `GET /health` - Dialog service health

## 🧪 Testing

### Postman Collection

Import the provided Postman collection to test the API:

1. **Dialog-Service-Proxy-API.postman_collection.json** - Complete API testing
2. **POSTMAN_COLLECTION_README.md** - Detailed testing instructions

### Test Scenarios

1. **Proxy vs Direct Comparison**: Compare responses through proxy vs direct access
2. **Error Handling**: Test validation and error responses
3. **Performance**: Measure response times
4. **Authentication**: Test JWT token handling

## 🏛️ Architecture Benefits

### 1. **API Compatibility**
- Old API endpoints continue to work
- Clients don't need to know about internal changes
- Seamless migration to microservices

### 2. **Data Isolation**
- Separate databases for each service
- Independent scaling and optimization
- Enhanced security through data separation

### 3. **Service Independence**
- Dialog service can be developed independently
- Different teams can work on different services
- Technology stack flexibility

### 4. **Transparent Proxying**
- JWT tokens passed through proxy
- Error handling and validation
- Centralized logging and monitoring

## 📁 Project Structure

```
├── monolith-app/                 # Monolith application
│   ├── src/
│   │   ├── routes/dialog.js     # Dialog proxy routes
│   │   ├── config/dialogService.js
│   │   └── ...
│   ├── Dockerfile
│   └── package.json
├── dialog-service/               # Dialog microservice
│   ├── src/
│   │   ├── routes/dialog.js     # Dialog service routes
│   │   ├── models/DialogMessage.js
│   │   └── ...
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml           # Multi-service orchestration
├── architecture-diagram.md      # System architecture
└── Dialog-Service-Proxy-API.postman_collection.json
```

## 🔧 Configuration

### Environment Variables

**Monolith App:**
```env
DB_HOST=postgres-monolith
DB_PORT=5432
DB_NAME=monolith_app
DIALOG_SERVICE_URL=http://dialog-service:3001
```

**Dialog Service:**
```env
DB_HOST=postgres-dialog
DB_PORT=5432
DB_NAME=dialog_service
```

## 🐳 Docker Images

Images are available on Docker Hub:

- `dmitry198728/otus-dz1-monolith-app:latest`
- `dmitry198728/otus-dz1-dialog-service:latest`

## 📈 Monitoring and Logs

```bash
# View logs
docker logs monolith_app
docker logs dialog_service
docker logs postgres_monolith
docker logs postgres_dialog

# Check container status
docker ps
```

## 🎯 Key Features Demonstrated

1. **Microservices Architecture**: Service separation and independence
2. **Proxy Pattern**: Transparent request routing
3. **Database Per Service**: Data isolation and independence
4. **API Compatibility**: Seamless migration without breaking changes
5. **Docker Containerization**: Easy deployment and scaling
6. **Error Handling**: Comprehensive error management
7. **Authentication**: JWT token handling across services

## 📚 Documentation

- [Architecture Diagram](architecture-diagram.md) - Visual system design
- [Postman Collection README](POSTMAN_COLLECTION_README.md) - API testing guide
- [Monolith App README](monolith-app/README.md) - Monolith documentation
- [Dialog Service README](dialog-service/README.md) - Microservice documentation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is part of the OTUS Highload Architect course.

## 👨‍💻 Author

**Dmitriy Shcheklein**
- GitHub: [@Dmitriy-Shcheklein](https://github.com/Dmitriy-Shcheklein)
- Docker Hub: [dmitry198728](https://hub.docker.com/u/dmitry198728)

---

**Note**: This project demonstrates modern microservices architecture patterns while maintaining backward compatibility with existing API clients.
