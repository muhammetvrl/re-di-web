# Disaster Risk Management Platform (DMS)

A comprehensive SaaS platform for disaster risk management and emergency coordination, built with React, TypeScript, and Vite.

## Platform Overview

The Disaster Risk Management Platform (DMS) streamlines organizations' preparedness and risk-management processes for emergencies such as natural disasters, human-caused threats, technological/cyber crises, and epidemics. The platform enables effective management of organizational communication processes both before and during a disaster.

### Business Model

- SaaS (Software as a Service)
- Subscription Model
- Consulting Services

### Core Modules

1. **Pre-Disaster Risk Management**
   - GAP Analysis Tool
   - Risk-Reduction Protocols & Monitoring
   - Organizational Chart & Task Management
   - API & Data-Source Integration

2. **Post-Disaster Coordination & Communication**
   - Rapid Response & Notification System
   - Post-Disaster Protocol Execution
   - Real-Time Data Integration
   - Task Assignment & Monitoring

3. **Payment Module**
   - Plan Management
   - Payment Processing
   - Invoicing & Reporting
   - API & Third-Party Integrations

## Tech Stack

- **Frontend Framework**: React 18.3.1
- **Build Tool**: Vite 6.2.0
- **Language**: TypeScript 5.7.2
- **Styling**: Tailwind CSS 3.4.1, PrimeReact 10.9.4
- **State Management**: Redux Toolkit 2.6.1
- **Routing**: React Router 6.22.3
- **Testing**: Jest, Cypress
- **Code Quality**: ESLint, Prettier

## Prerequisites

- Node.js (LTS version recommended)
- Yarn package manager

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   yarn install
   ```
3. Start the development server:
   ```bash
   yarn dev
   ```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3000/api
VITE_API_TIMEOUT=30000

# Feature Flags
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_LOGGING=true

# Authentication
VITE_AUTH_CLIENT_ID=your_client_id
VITE_AUTH_DOMAIN=your_auth_domain

# Environment
VITE_ENV=development # or production

# External Services
VITE_WEATHER_API_KEY=your_weather_api_key
VITE_AFAD_API_KEY=your_afad_api_key
VITE_SMS_PROVIDER_KEY=your_sms_provider_key
```

## Available Scripts

- `yarn dev` - Start development server
- `yarn build` - Build for production
- `yarn preview` - Preview production build locally
- `yarn lint` - Run ESLint
- `yarn lint:fix` - Fix ESLint issues
- `yarn format` - Format code with Prettier
- `yarn test` - Run all tests (unit + E2E)
- `yarn test:unit` - Run Jest unit tests
- `yarn test:e2e` - Run Cypress E2E tests
- `yarn test:component` - Open Cypress component test runner

## Project Structure

```
├── src/                    # Source code
│   ├── components/        # Reusable components
│   │   ├── pre-disaster/ # Pre-disaster module
│   │   ├── post-disaster/# Post-disaster module
│   │   └── payment/      # Payment module
│   ├── services/         # API services
│   ├── store/           # Redux store
│   └── utils/           # Utility functions
├── public/               # Static assets
├── cypress/             # Cypress tests
│   ├── e2e/            # End-to-end tests
│   └── component/      # Component tests
└── config/             # Configuration files
```

## Testing

The project uses both Jest for unit tests and Cypress for component and E2E tests.

### Unit Tests
```bash
yarn test:unit
```

### Component Tests
```bash
yarn test:component
```

### E2E Tests
```bash
yarn test:e2e
```

## Security Considerations

1. Never commit `.env` files to version control
2. Add `.env` to `.gitignore`
3. Use environment-specific `.env` files
4. Keep sensitive information in `.env.local`
5. Implement proper authentication and authorization
6. Follow security best practices for API integrations
7. Regular security audits and penetration testing

## Contributing

1. Create a new branch for your feature
2. Make your changes
3. Run tests and ensure they pass
4. Submit a pull request

## License

[Add your license information here]


# Cypress Folder Structure

The following Cypress folder structure has been created as per the project requirements and the provided screenshot:

- cypress/
  - component/
  - e2e/
  - support/
