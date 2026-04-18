# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Fresh Expo TypeScript project (blank slate). React Native 0.81.5, Expo ~54.0.33, React 19.1.0. New Architecture enabled.

## Commands

```bash
npm start              # Start Expo dev server
npm run ios            # Run on iOS simulator
npm run android        # Run on Android emulator
npm run web            # Run in browser
```

No test runner, linter, or formatter is configured yet.

## Architecture

- **Entry point**: `index.ts` registers the root component via `registerRootComponent`
- **Root component**: `App.tsx` — single functional component
- **Styling**: React Native `StyleSheet` API
- **TypeScript**: strict mode, extends `expo/tsconfig.base`
- **Config**: `app.json` for Expo settings (portrait orientation, light UI style, tablet support on iOS, edge-to-edge on Android)
