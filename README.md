# Magic Cards IO Tests

A comprehensive TypeScript Playwright testing framework for Magic: The Gathering card database testing.

## Project Structure

```
magicardsiotests/
├── src/
│   ├── pages/           # Page Object Models
│   ├── types/           # TypeScript interfaces and types
│   └── utils/           # Utility functions and helpers
├── tests/               # Test specifications
├── playwright.config.ts # Playwright configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Project dependencies and scripts
```

## Features

- ✅ TypeScript support with strict type checking
- ✅ Page Object Model pattern for maintainable tests
- ✅ Cross-browser testing (Chrome, Firefox, Safari, Edge)
- ✅ Mobile device testing
- ✅ API testing capabilities
- ✅ Screenshot and video recording on failures
- ✅ Trace collection for debugging
- ✅ HTML test reports
- ✅ Parallel test execution

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd magicardsiotests
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npm run install:browsers
```

## Running Tests

### All Tests
```bash
npm test
```

### Tests with Browser UI (Headed Mode)
```bash
npm run test:headed
```

### Debug Mode
```bash
npm run test:debug
```

### Interactive UI Mode
```bash
npm run test:ui
```

### View Test Report
```bash
npm run report
```

## Test Categories

### Homepage Tests (`tests/homepage.spec.ts`)
- Page loading verification
- Navigation element visibility
- Search functionality
- Mobile responsiveness
- Error handling

### Search Tests (`tests/search.spec.ts`)
- Card searching functionality
- Search results validation
- Special character handling
- Common card searches
- No results handling

### API Tests (`tests/api.spec.ts`)
- Magic: The Gathering API integration
- Card data retrieval
- Search filtering
- Rate limiting handling
- Data structure validation

## Page Object Models

### HomePage (`src/pages/HomePage.ts`)
Encapsulates homepage interactions:
- Navigation to homepage
- Search functionality
- Element waiting and validation

### SearchResultsPage (`src/pages/SearchResultsPage.ts`)
Manages search results page:
- Result counting and validation
- Card selection and interaction
- Pagination handling

## Utilities

### TestUtils (`src/utils/TestUtils.ts`)
Common testing utilities:
- Element waiting helpers
- Screenshot capturing
- Random test data generation
- Network idle waiting
- Scrolling utilities

## Configuration

### Playwright Configuration (`playwright.config.ts`)
- Multi-browser testing setup
- Base URL configuration
- Retry and timeout settings
- Report generation settings
- Trace and screenshot collection

### TypeScript Configuration (`tsconfig.json`)
- Strict type checking
- Modern ES features support
- Source maps for debugging
- Declaration file generation

## Continuous Integration

The project is configured for CI/CD with:
- Automatic retry on failures in CI environment
- Optimized worker configuration for CI
- HTML report generation
- Artifact collection for failed tests

## Test Data Types

The project includes TypeScript interfaces for:
- Card data structure
- API responses
- Search filters
- Test data models

## Best Practices

1. **Page Object Model**: All page interactions are encapsulated in page objects
2. **Type Safety**: Full TypeScript support with proper typing
3. **Async/Await**: Modern asynchronous JavaScript patterns
4. **Error Handling**: Graceful handling of network issues and timeouts
5. **Test Isolation**: Each test is independent and can run in parallel
6. **Descriptive Names**: Clear test and method naming for maintainability

## Debugging

- Use `npm run test:debug` for step-by-step debugging
- Screenshots and videos are captured on test failures
- Trace files can be viewed with Playwright's trace viewer
- Use VS Code with Playwright extension for enhanced debugging

## Contributing

1. Follow the existing code structure and patterns
2. Add appropriate type definitions
3. Include both positive and negative test cases
4. Update documentation for new features
5. Ensure all tests pass before submitting changes

## Troubleshooting

### Common Issues

1. **Browser Installation**: Run `npm run install:browsers` if tests fail to start
2. **Network Timeouts**: Increase timeout values in `playwright.config.ts`
3. **Element Not Found**: Update selectors in page object models
4. **API Rate Limiting**: Add appropriate delays between API requests

### Support

For issues and questions:
1. Check the Playwright documentation
2. Review test output and traces
3. Verify network connectivity
4. Ensure all dependencies are installed correctly
