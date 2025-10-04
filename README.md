# SecuFi Admin Console

A comprehensive administrative dashboard for financial services operations, built with modern React and designed for managing customer relationships, compliance, and business intelligence.

![SecuFi Admin Console](https://img.shields.io/badge/React-18-blue) ![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.0-blue) ![Vite](https://img.shields.io/badge/Vite-6.0-purple) ![TypeScript](https://img.shields.io/badge/TypeScript-Ready-green)

## 🚀 Features

### Core Modules
- **Dashboard Overview** - Real-time metrics, system status, and performance analytics
- **Ops Workbench** - Case management, queue monitoring, and workflow automation
- **Customer 360** - Comprehensive customer management with portfolio analytics
- **Partner 360** - Partner relationship management and performance tracking
- **Privacy Center** - GDPR compliance, consent management, and privacy requests
- **Document Pipeline** - Document processing, parsing, and classification
- **Gap Engine** - Automated gap detection and resolution tracking
- **Nudge Studio** - Multi-channel campaign management and automation
- **Playbooks** - Workflow automation and business process management
- **Insights & Analytics** - Advanced analytics, cohort analysis, and reporting
- **Emergency Management** - Break-glass procedures and emergency workflows
- **System Administration** - User management, roles, and permissions

### Technical Highlights
- **Modern React Architecture** with functional components and hooks
- **Responsive Design** that works seamlessly across all devices
- **Dark-first Theme** with professional styling and smooth transitions
- **Interactive Data Visualizations** using Recharts
- **Advanced Search & Filtering** across all data tables
- **Real-time Status Indicators** and live updates
- **Comprehensive Form Handling** with validation and error management
- **Role-based Access Control** with granular permissions

## 🛠 Technology Stack

- **Frontend**: React 18, React Router v6
- **Styling**: Tailwind CSS, Shadcn/UI Components
- **Icons**: Lucide React
- **Charts**: Recharts
- **Build Tool**: Vite
- **Package Manager**: PNPM

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/AbhiKal21/secufi-admin-console.git

# Navigate to project directory
cd secufi-admin-console

# Install dependencies
pnpm install

# Start development server
pnpm run dev
```

## 🚀 Development

```bash
# Start development server
pnpm run dev

# Build for production
pnpm run build

# Preview production build
pnpm run preview

# Lint code
pnpm run lint
```

## 📁 Project Structure

```
secufi-admin/
├── src/
│   ├── components/
│   │   └── layout/
│   │       ├── DashboardLayout.jsx
│   │       ├── Sidebar.jsx
│   │       └── Header.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── ops/
│   │   ├── customers/
│   │   ├── partners/
│   │   ├── privacy/
│   │   ├── documents/
│   │   ├── gaps/
│   │   ├── nudges/
│   │   ├── playbooks/
│   │   ├── insights/
│   │   ├── emergency/
│   │   └── admin/
│   ├── App.jsx
│   └── main.jsx
├── public/
├── index.html
└── package.json
```

## 🎨 Design System

The application follows a consistent design system with:

- **Color Palette**: Professional dark theme with accent colors
- **Typography**: Clean, readable fonts with proper hierarchy
- **Spacing**: Consistent spacing using Tailwind's spacing scale
- **Components**: Reusable UI components built with Shadcn/UI
- **Icons**: Consistent iconography using Lucide React
- **Animations**: Smooth transitions and micro-interactions

## 📊 Key Features

### Dashboard Analytics
- Real-time system health monitoring
- Key performance indicators with trend analysis
- Interactive charts showing case volume and status distribution
- Recent activity feed with live updates

### Case Management
- Comprehensive case tracking and assignment
- Priority-based routing with visual indicators
- Timeline view with complete case history
- Integrated playbook suggestions and automation

### Customer Management
- 360-degree customer view with portfolio analytics
- Advanced search and filtering capabilities
- KYC status tracking and compliance monitoring
- Risk profile management with visual indicators

### Campaign Management
- Multi-channel campaign creation (WhatsApp, Email, SMS, Push)
- Advanced audience segmentation and targeting
- Real-time performance analytics and response tracking
- A/B testing capabilities for optimization

## 🔐 Security & Compliance

- Role-based access control with granular permissions
- Audit logging for all critical operations
- GDPR compliance tools and privacy request management
- Secure document handling and processing

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop computers (1920px and above)
- Laptops (1024px - 1919px)
- Tablets (768px - 1023px)
- Mobile devices (320px - 767px)

## 🚀 Deployment

The application is built as a static React app and can be deployed to any static hosting service:

```bash
# Build for production
pnpm run build

# The dist/ folder contains the production build
```

Recommended hosting platforms:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Azure Static Web Apps

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with modern React best practices
- UI components powered by Shadcn/UI
- Icons provided by Lucide React
- Charts and visualizations by Recharts
- Styling framework by Tailwind CSS

## 📞 Support

For support and questions, please open an issue in the GitHub repository.

---

**Built with ❤️ for modern financial services operations**
