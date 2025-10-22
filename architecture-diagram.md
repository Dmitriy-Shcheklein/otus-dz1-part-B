# System Design: Dialog Service Architecture

## High-Level Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        C[Client Apps<br/>Web/Mobile]
    end
    
    subgraph "Monolith App"
        MA[Monolith App<br/>Port 3000<br/>Auth + Proxy]
    end
    
    subgraph "Microservices"
        DS[Dialog Service<br/>Port 3001<br/>Message Logic]
    end
    
    subgraph "Data Layer"
        MDB[(Monolith DB<br/>Users/Posts)]
        DDB[(Dialog DB<br/>Messages)]
    end
    
    C -->|HTTP| MA
    MA -->|Proxy| DS
    MA -->|Read/Write| MDB
    DS -->|Read/Write| DDB
    
    classDef client fill:#e1f5fe
    classDef monolith fill:#f3e5f5
    classDef service fill:#e8f5e8
    classDef database fill:#fff3e0
    
    class C client
    class MA monolith
    class DS service
    class MDB,DDB database
```

## How to Convert to JPEG

### Option 1: Online Mermaid Editor
1. Go to https://mermaid.live/
2. Copy the mermaid code above
3. Paste it into the editor
4. Click "Download" and select "PNG" or "JPEG"

### Option 2: VS Code Extension
1. Install "Mermaid Preview" extension
2. Open this file in VS Code
3. Right-click on the diagram
4. Select "Export as Image"

### Option 3: Command Line (if you have mermaid-cli installed)
```bash
npx @mermaid-js/mermaid-cli -i architecture-diagram.md -o architecture-diagram.png
```

## Architecture Description

**Key Components:**
- **Client Apps**: Web and mobile applications
- **Monolith App**: Main entry point, handles authentication and proxies requests
- **Dialog Service**: Dedicated microservice for message handling
- **Monolith DB**: Stores users, posts, and other core data
- **Dialog DB**: Stores only dialog messages and related data

**Data Flow:**
1. Client sends request to Monolith App
2. Monolith App validates authentication and input
3. Monolith App proxies dialog requests to Dialog Service
4. Dialog Service processes message logic using its own database
5. Response flows back through the same path

**Benefits:**
- Service isolation and independent scaling
- Data separation for security
- Simple client integration through single entry point
- Clear separation of concerns
