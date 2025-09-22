# 🔥 Smoke Tests for Magic Cards IO

## Overview

Smoke tests are fast, essential tests that verify the basic functionality of the Magic Cards IO website. These tests are designed to quickly identify if the site is up and running with core features working.

## What Do Smoke Tests Cover?

### 🌐 **Website Accessibility**
- Site loads successfully
- No critical error pages (404, 500, etc.)
- Basic page structure is present

### 📝 **Page Content & Meta**
- Page title contains relevant keywords
- Favicon is present
- Page has meaningful content

### 🔍 **Search Functionality**
- Search input field exists and is functional
- Search can accept input
- Basic search operations work

### 🧭 **Navigation & Structure**
- Navigation elements are present
- Page has proper structure (header, footer, etc.)
- Core UI elements are visible

### 🎯 **Core Features**
- Card search returns results
- Site works with common Magic card names
- Basic user interactions function

### ⚡ **Performance & Responsiveness**
- Page loads within reasonable time
- Site works on desktop and mobile viewports
- No critical JavaScript errors

### 🔌 **API Connectivity**
- External APIs (Magic: The Gathering API) are accessible
- Data retrieval functions properly

### 🔒 **Security & Standards**
- Site uses HTTPS
- Basic security headers are present
- No obvious security issues

### 💪 **Overall Health**
- Comprehensive site health check
- Multiple critical systems working
- Site is interactive and functional

## Running Smoke Tests

### Quick Smoke Test
```bash
npm run test:smoke
```

### Smoke Test with Browser UI (for debugging)
```bash
npm run test:smoke:headed
```

### View Smoke Test Results
```bash
npm run report:smoke
```

## Test Strategy

- **Fast Execution**: Smoke tests run quickly (under 10 minutes)
- **Essential Only**: Only tests critical functionality
- **Fault Tolerant**: Tests are designed to work even if specific elements change
- **Multiple Fallbacks**: Uses multiple strategies to find elements
- **Clear Indicators**: 🔥 emoji prefix indicates smoke tests

## When to Run Smoke Tests

- **After deployments** - Verify deployment was successful
- **Daily health checks** - Ensure site is functioning
- **Before full test suite** - Quick validation before longer tests
- **CI/CD pipeline** - Fast feedback on build quality
- **Production monitoring** - Regular health checks

## Understanding Results

### ✅ **All Tests Pass**
- Site is healthy and functional
- Core features working properly
- Safe to proceed with detailed testing

### ❌ **Some Tests Fail**
- Check specific failure messages
- May indicate site issues or changes
- Investigate before running full test suite

### 🚨 **Many Tests Fail**
- Likely indicates site is down or has major issues
- Check site manually
- Investigate infrastructure/deployment issues

## Test Configuration

Smoke tests use a special configuration (`playwright-smoke.config.ts`) that:
- Runs only essential tests
- Uses fewer browser configurations
- Has optimized timeouts
- Generates separate reports

## Maintenance

- Update selectors if site structure changes
- Add new smoke tests for critical new features
- Remove obsolete tests for removed features
- Keep tests fast and focused on essentials

## Integration with CI/CD

Smoke tests are perfect for:
- Pre-deployment validation
- Post-deployment verification
- Scheduled health checks
- Quick developer feedback

Example CI/CD usage:
```yaml
# Fast smoke test before full test suite
- name: Run Smoke Tests
  run: npm run test:smoke

# Only run full tests if smoke tests pass
- name: Run Full Test Suite
  if: success()
  run: npm test
```
