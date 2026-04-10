<<<<<<>> HEAD
# Welcome to your Lovable project

TODO: Document your project here
=======
# Anavaya Insight 🚀

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

An AI-powered legal case priority dashboard that analyzes and visualizes Supreme Court cases from historical datasets. Built with modern web technologies for fast, responsive, and accessible case management.

![Anavaya Insight Preview](https://via.placeholder.com/800x400/1a1a2e/ffffff?text=Anavaya+Insight+Dashboard)

## ✨ Features

- **📊 Case Priority Dashboard**: AI-analyzed case rankings with priority scores
- **🔍 Advanced Filtering**: Filter cases by priority level (Critical, High, Medium, Low)
- **📱 Responsive Design**: Optimized for desktop and mobile devices
- **🎨 Modern UI**: Built with Tailwind CSS and Radix UI components
- **⚡ Fast Performance**: Powered by Vite for lightning-fast development and builds
- **📈 Data Visualization**: Interactive charts and statistics
- **🔒 Secure & Private**: Client-side processing with no data transmission
- **♿ Accessible**: WCAG-compliant components for inclusive design

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, PostCSS
- **UI Components**: Radix UI, shadcn/ui
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Data Processing**: Custom CSV parser for Supreme Court dataset
- **Build Tools**: ESLint, Vitest, TypeScript

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/The-Yesh21/anavaya-insight.git
   cd anavaya-insight
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

The built files will be in the `dist/` directory.

## 🌐 Deployment

### Vercel (Recommended)

1. **Connect your GitHub repo** to Vercel
2. **Deploy automatically** on every push to main branch
3. **Custom domain** support included

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/The-Yesh21/anavaya-insight)

### Netlify

1. **Connect repository** in Netlify dashboard
2. **Set build command**: `npm run build`
3. **Set publish directory**: `dist`
4. **Deploy**

### GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add deploy script** to `package.json`:
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Deploy**
   ```bash
   npm run build
   npm run deploy
   ```

## 📊 Dataset

This application uses the Supreme Court Database (1946-2020) containing over 9,000 cases with detailed legal information including:

- Case metadata (docket numbers, dates, parties)
- Legal classifications (issue areas, law types)
- Court decisions and voting patterns
- Jurisdiction and procedural details

Data is processed client-side for privacy and performance.

## 🎯 Usage

1. **Browse Cases**: View all cases in the priority dashboard
2. **Filter by Priority**: Use the filter buttons to focus on specific priority levels
3. **View Details**: Click on any case card to see detailed information
4. **Responsive Navigation**: Use the navbar to jump to different sections

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Supreme Court Database for the comprehensive legal dataset
- Radix UI and shadcn/ui for beautiful, accessible components
- The open-source community for amazing tools and libraries

---

**Made with ❤️ for legal professionals and data enthusiasts**

[🌐 Live Demo](https://anavaya-insight.vercel.app) | [📧 Contact](mailto:contact@anavaya.com) | [🐛 Report Issues](https://github.com/The-Yesh21/anavaya-insight/issues)
>>>>>>> master
