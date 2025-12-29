# Next.js

A modern Next.js 14 application built with TypeScript and Tailwind CSS.

## 🚀 Features

- **Next.js 14** - Latest version with improved performance and features
- **React 18** - Latest React version with enhanced capabilities
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development

## 📋 Prerequisites

- Node.js (v14.x or higher)
- npm or yarn


## 🛠️ Installation

1. Install dependencies:
  ```bash
  npm install
  # or
  yarn install
  ```

2. Start the development server:
  ```bash
  npm run dev
  # or
  yarn dev
  ```
3. Open [http://localhost:4028](http://localhost:4028) with your browser to see the result.

## 📁 Project Structure

```
nextjs-js-tailwind/
├── public/             # Static assets
├── src/
│   ├── app/            # App router components
│   │   ├── layout.tsx  # Root layout component
│   │   └── page.tsx    # Main page component
│   ├── components/     # Reusable UI components
│   ├── styles/         # Global styles and Tailwind configuration
├── next.config.mjs     # Next.js configuration
├── package.json        # Project dependencies and scripts
├── postcss.config.js   # PostCSS configuration
└── tailwind.config.js  # Tailwind CSS configuration

```

## 🧩 Page Editing

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

## 🎨 Styling

This project uses Tailwind CSS for styling with the following features:
- Utility-first approach for rapid development
- Custom theme configuration
- Responsive design utilities
- PostCSS and Autoprefixer integration

## 📦 Available Scripts

- `npm run dev` - Start development server on port 4028
- `npm run build` - Build the application for production
- `npm run start` - Start the development server
- `npm run serve` - Start the production server
- `npm run lint` - Run ESLint to check code quality
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run format` - Format code with Prettier

## 📱 Deployment

Build the application for production:

  ```bash
  npm run build
  ```

## 📚 Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial

You can check out the [Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## 🙏 Acknowledgments

- Built with [Rocket.new](https://rocket.new)
- Powered by Next.js and React
- Styled with Tailwind CSS

Built with ❤️ on Rocket.new

## Backend API Setup

### Starting the Backend Server

The application uses a Node.js/Express backend to fetch live IPO data from NSE and BSE.

1. **Start the backend server:**
```bash
cd src/server
npm install
npm run dev
```

The backend server will start on `http://localhost:5000` and automatically:
- Fetch IPO data from NSE and BSE APIs
- Sync data every 6 hours
- Save live data to `public/data/live-ipo-data.json`
- Provide REST API endpoints for the frontend

### API Endpoints

- `GET /api/ipo/all` - Get all IPOs
- `GET /api/ipo/:symbol` - Get specific IPO by symbol
- `GET /api/ipo/:symbol/details` - Get live details from NSE/BSE
- `GET /api/ipo/stats/dashboard` - Get dashboard statistics
- `GET /api/health` - Health check endpoint

### Environment Variables

Create a `.env` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
PORT=5000
```

### Data Flow

1. **Backend** fetches data from NSE/BSE APIs → Syncs to JSON files
2. **Frontend** calls backend API → Displays live data
3. **Fallback**: If backend is offline, frontend uses cached JSON files

### Troubleshooting

**Issue: NSE/BSE data not visible**
- Ensure backend server is running on port 5000
- Check browser console for API errors
- Verify `.env` file has `NEXT_PUBLIC_API_URL=http://localhost:5000/api`
- Test backend health: `curl http://localhost:5000/api/health`

**Issue: Backend API errors**
- NSE/BSE APIs may have rate limits or be temporarily unavailable
- Backend will automatically fall back to cached data
- Check `src/server/index.ts` logs for detailed error messages

## API Integration

### IPO Alerts API

The application now uses IPO Alerts API for fetching live IPO data instead of NSE/BSE APIs.

**API Key:** `db7fe40f542309cf60d635367ed3a737488816fc9a98b9bb34c76d8c63a9d602`

**Endpoints:**
- Open IPOs: `GET https://api.ipoalerts.in/ipos?status=open`
- Closed IPOs: `GET https://api.ipoalerts.in/ipos?status=closed&type=EQ&year=2026`
- Upcoming IPOs: `GET https://api.ipoalerts.in/ipos?status=upcoming`

**API Response Structure:**
Refer to [IPO Alerts API Documentation](https://ipoalerts.in/docs/api-reference/ipo-object) for detailed response object structure.

### Environment Variables

Make sure to set the following environment variables:

```env
IPO_ALERTS_API_KEY=db7fe40f542309cf60d635367ed3a737488816fc9a98b9bb34c76d8c63a9d602
IPO_ALERTS_BASE_URL=https://api.ipoalerts.in
```

### Backend Server Setup

1. **Start the backend server:**
   ```bash
   cd src/server
   npm install
   npm run dev
   ```

2. **The backend will:**
   - Fetch data from IPO Alerts API every 6 hours
   - Cache data locally in JSON files
   - Apply GMP and admin overrides
   - Serve data to the frontend

3. **Backend endpoints:**
   - `GET /api/ipos/open` - Get open IPOs
   - `GET /api/ipos/closed?year=2026` - Get closed IPOs (optional year parameter)
   - `GET /api/ipos/upcoming` - Get upcoming IPOs
   - `GET /api/ipos/all` - Get all IPOs
   - `POST /api/admin/sync` - Manual data sync trigger