# FRM-AI Next.js Frontend

A modern, production-ready financial trading platform built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Next.js** with App Router for optimal performance
- **Server-Side Rendering (SSR)** for better SEO and loading speeds
- **TypeScript** for type safety and better developer experience
- **Tailwind CSS** with custom financial theme
- **ShadCN UI** components for consistent design
- **React Query** for efficient data fetching and caching
- **Dark/Light mode** support with next-themes
- **Mobile-responsive** design
- **Production-optimized** with security headers and compression

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page (Social Feed)
│   ├── globals.css        # Global styles with financial theme
│   ├── providers.tsx      # React Query and Theme providers
│   ├── market/            # Market analysis page
│   ├── community/         # Community hub page
│   ├── portfolio/         # Portfolio management page
│   ├── analysis/          # AI analysis page
│   └── ...               # Other pages
├── components/
│   ├── dashboard/         # Dashboard components
│   ├── layout/           # Layout components (Header, Sidebar)
│   ├── social/           # Social features
│   └── ui/               # ShadCN UI components
├── hooks/                # Custom React hooks
└── lib/                  # Utility functions
```

## 🛠️ Development

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open browser:**
   Navigate to [http://localhost:8080](http://localhost:8080)

### Available Scripts

- `npm run dev` - Start development server on port 8080
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler check

## 🏗️ Production Build

### Build Optimization

The project includes several production optimizations:

- **Automatic code splitting** by Next.js
- **Image optimization** with Next.js Image component
- **Bundle compression** with gzip
- **Security headers** configured in next.config.js
- **SEO optimization** with metadata API

### Build Process

```bash
# Build for production
npm run build

# Start production server
npm run start
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for environment-specific variables:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:8080

# External Services
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=your_ga_id
```

### Next.js Configuration

Key configurations in `next.config.js`:

- **API proxy** to backend at `/api/*`
- **Security headers** for production
- **Image domains** for external images
- **Compression** enabled
- **SWC minification** for faster builds

## 🎨 Styling

### Tailwind CSS Theme

The project uses a custom financial theme with:

- **CSS Variables** for dynamic theming
- **Financial color palette** (bull/bear colors)
- **Custom gradients** and shadows
- **Responsive breakpoints**
- **Dark/light mode** support

### Component Library

Built on top of **ShadCN UI** with custom modifications:

- Financial-specific styling
- Consistent spacing and typography
- Accessibility-focused components
- Customizable through CSS variables

## 🔌 API Integration

### React Query Setup

- **Optimistic updates** for better UX
- **Background refetching** for real-time data
- **Error boundary** handling
- **Cache management** for performance

### Backend Integration

- **Proxy configuration** for API calls
- **Type-safe** API interfaces
- **Error handling** middleware
- **Loading states** management

## 📱 Mobile Support

- **Responsive design** across all screen sizes
- **Touch-friendly** interactions
- **Progressive Web App** capabilities
- **Mobile-first** approach

## 🔒 Security

Production security features:

- **Content Security Policy** headers
- **X-Frame-Options** protection
- **CSRF** protection
- **Environment variable** security
- **Dependency scanning**

## 🚀 Deployment

### Recommended Platforms

1. **Vercel** (Optimal for Next.js)
2. **Netlify**
3. **AWS Amplify**
4. **Docker** with custom setup

### Deployment Process

```bash
# Build and export
npm run build

# Deploy static files
# (Follow platform-specific instructions)
```

## 📊 Performance

### Optimizations Included

- **Image optimization** with Next.js Image
- **Font optimization** with next/font
- **Bundle splitting** automatic
- **Tree shaking** enabled
- **Compression** via gzip
- **Caching** strategies implemented

### Monitoring

- **Core Web Vitals** tracking
- **Performance** monitoring setup
- **Error** reporting integration
- **Analytics** implementation ready

## 🔄 Migration from Vite

This project successfully migrates from Vite + React to Next.js while maintaining:

- ✅ All existing components and functionality
- ✅ Styling and theme consistency
- ✅ Type safety with TypeScript
- ✅ Development experience improvements
- ✅ Production optimization benefits

### Key Migration Benefits

1. **SEO Improvements** - Server-side rendering
2. **Performance** - Automatic optimizations
3. **Scalability** - Built for production
4. **Developer Experience** - Better tooling
5. **Deployment** - Easier deployment options

## 📝 Contributing

1. Follow the existing code structure
2. Use TypeScript for type safety
3. Follow the component naming conventions
4. Write responsive, accessible components
5. Test on multiple screen sizes

## 📄 License

This project is part of the FRM-AI trading platform.

---

**Built for commercial trading platform deployment with enterprise-grade performance and security.**
