[![Node.js CI CD Pipeline](https://github.com/Ali12233444/node-cicd-lab-week7/actions/workflows/ci.yml/badge.svg)](https://github.com/Ali12233444/node-cicd-lab-week7/actions/workflows/ci.yml)

# Node.js CI/CD Lab - Student Management System

A simple Node.js application for a Student Management System with automated unit tests, a build script, and a GitHub Actions CI/CD pipeline.

## Available Commands

Run the application:

```powershell
npm start
```

Run automated unit tests:

```powershell
npm test
```

Build the production package into the `dist/` directory:

```powershell
npm run build
```

## CI/CD Pipeline

The GitHub Actions workflow runs automated tests on Node.js 20 and 22 with npm dependency caching enabled.
