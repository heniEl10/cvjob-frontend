# CVJob Frontend - Next.js Job Application Platform

A modern, responsive job application platform built with Next.js, TypeScript, and Tailwind CSS. This frontend application provides an intuitive interface for job seekers and employers to connect through a sophisticated resume parsing and job matching system.

## 🚀 Features

- **Modern UI/UX**: Built with Next.js 14 and Tailwind CSS for a responsive, beautiful interface
- **TypeScript**: Full type safety and better development experience
- **Responsive Design**: Mobile-first approach that works on all devices
- **Job Search & Filtering**: Advanced search capabilities with multiple filters
- **Resume Upload & Parsing**: Integrated with backend resume parsing service
- **User Authentication**: Secure login and registration system
- **Dashboard**: Personalized dashboard for job seekers and employers
- **Real-time Updates**: Live notifications and updates

## 📱 Screenshots

### Homepage
![Homepage](./public/images/homepage-screenshot.jpeg)

### Dashboard
![Dashboard](./public/images/dashboard-screenshot.jpeg)

### Resume Parser
![Resume Parser](./public/images/resume-parser-screenshot.jpeg)

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks & Context
- **HTTP Client**: Fetch API / Axios
- **Icons**: Heroicons / Lucide React
- **Forms**: React Hook Form
- **Validation**: Zod

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Backend API running (see [cvjob-backend](https://github.com/heniEl10/cvjob-backend))

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/heniEl10/cvjob-frontend.git
cd cvjob-frontend
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Environment Variables
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=CVJob
```

### 4. Run the Development Server
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
cvjob-frontend/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication routes
│   ├── (dashboard)/       # Dashboard routes
│   ├── (home)/            # Public home routes
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   └── layout.tsx         # Root layout
├── components/             # Reusable components
├── lib/                    # Utility functions
├── public/                 # Static assets
│   └── images/            # Application screenshots
├── types/                  # TypeScript type definitions
└── package.json           # Dependencies and scripts
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler

## 🔧 Configuration

The application can be configured through environment variables and the `next.config.js` file. Key configurations include:

- API endpoints
- Authentication settings
- Feature flags
- Analytics configuration

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables
4. Deploy automatically

### Other Platforms
The application can be deployed to any platform that supports Node.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Heroku

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Related Projects

- [CVJob Backend](https://github.com/heniEl10/cvjob-backend) - Django REST API backend
- [CVJob Mobile](https://github.com/heniEl10/cvjob-mobile) - React Native mobile app (coming soon)

## 📞 Support

If you have any questions or need support, please open an issue on GitHub or contact the development team.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**