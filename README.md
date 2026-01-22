# ⚡ API Forge

> Forge production-ready API integration projects in seconds

**API Forge** is a CLI tool that generates complete, production-ready API integration projects with authentication, error handling, rate limiting, logging, and testing built-in. Stop writing boilerplate - start building features.

## ✨ Features

- 🔐 **OAuth 2.0 Authentication** - Token management with automatic refresh
- 🔄 **Smart Retry Logic** - Automatic retry with exponential backoff
- ⚡ **Rate Limiting** - Configurable request throttling
- 📝 **Structured Logging** - Winston logger with error/combined logs
- 🎯 **Type Safety** - Full TypeScript support with interfaces
- ✅ **Testing Setup** - Jest configuration with example tests
- 🛠️ **Error Handling** - Custom error classes for different scenarios
- 📦 **Zero Config** - Works out of the box with sensible defaults

## 🚀 Quick Start

```bash
# Install globally
npm install -g api-forge

# Create a new project
api-forge init my-api-project

# Start building
cd my-api-project
npm install
npm run dev
```

## 📦 Generated Project Structure

```
my-api-project/
├── src/
│   ├── client/
│   │   └── api-client.ts       # Axios client with retry & interceptors
│   ├── auth/
│   │   └── oauth2.ts            # OAuth2 token manager
│   ├── middleware/
│   │   └── rate-limiter.ts      # Rate limiting middleware
│   ├── services/
│   │   └── example.service.ts   # Example service with CRUD
│   ├── utils/
│   │   ├── logger.ts            # Winston logger
│   │   └── errors.ts            # Custom error classes
│   └── types/
│       └── index.ts             # TypeScript interfaces
├── tests/
│   └── example.test.ts          # Jest test examples
├── .env.example                 # Environment variables template
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md                    # Complete project documentation
```

## 🔧 Usage

### Basic Command

```bash
api-forge init <project-name>
```

### Options

```bash
-a, --auth <type>    Authentication type (oauth2, jwt, apikey) [default: oauth2]
--no-git             Skip git initialization
-h, --help           Display help
```

### Examples

```bash
# Create project with OAuth2 (default)
api-forge init shopify-integration

# Create project with JWT authentication
api-forge init my-api --auth jwt

# Create project without git initialization
api-forge init my-api --no-git
```

## 🎯 What You Get

### OAuth2 Manager
Automatic token refresh and management:

```typescript
const oauth2Manager = new OAuth2Manager({
  clientId: process.env.CLIENT_ID!,
  clientSecret: process.env.CLIENT_SECRET!,
  tokenUrl: process.env.TOKEN_URL!
});

// Token automatically refreshed when expired
const token = await oauth2Manager.getAccessToken();
```

### API Client
Axios client with retry logic and error handling:

```typescript
const apiClient = new ApiClient(baseURL, oauth2Manager);

// Automatic retry on transient failures
const data = await apiClient.get('/api/users');
```

### Rate Limiter
Configurable request throttling:

```typescript
const rateLimiter = new RateLimiter({
  maxRequests: 100,
  windowMs: 60000  // 100 requests per minute
});

await rateLimiter.checkLimit();
```

### Structured Logging
Winston logger with file and console output:

```typescript
logger.info('API request started', { endpoint: '/users' });
logger.error('Request failed', { error: error.message });
```

## 🛠️ Development

```bash
# Clone the repository
git clone https://github.com/pavlionix/api-forge.git
cd api-forge

# Install dependencies
npm install

# Run locally
npm run dev init test-project

# Build
npm run build

# Test generated project
npm run dev init test-project
cd test-project
npm install
npm test
```

## 📖 Generated Project Features

Every generated project includes:

- ✅ Complete OAuth2 flow with token refresh
- ✅ Axios client with automatic retry (3 attempts, exponential backoff)
- ✅ Rate limiting middleware
- ✅ Winston logger with separate error/combined logs
- ✅ Custom error classes (ApiError, ValidationError, AuthenticationError, RateLimitError)
- ✅ TypeScript interfaces for API responses
- ✅ Jest test setup with examples
- ✅ Environment configuration with .env.example
- ✅ ESLint and Prettier configuration
- ✅ Comprehensive README with usage examples

## 🎓 Use Cases

Perfect for:

- 🛒 E-commerce integrations (Shopify, WooCommerce)
- 💳 Payment gateways (Stripe, PayPal)
- 📧 Email services (SendGrid, Mailgun)
- 📊 Analytics platforms (Google Analytics, Mixpanel)
- 💬 Communication APIs (Twilio, Slack)
- ☁️ Cloud services (AWS, Azure, GCP)
- 📱 Social media APIs (Twitter, Facebook, LinkedIn)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

MIT © [pavlionix](https://github.com/pavlionix)

## 🔗 Links

- [GitHub Repository](https://github.com/pavlionix/api-forge)
- [Report Issues](https://github.com/pavlionix/api-forge/issues)
- [Author's Profile](https://github.com/pavlionix)

---

**Built with ❤️ by [pavlionix](https://github.com/pavlionix)**
