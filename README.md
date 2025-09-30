# Interactive Digital Portfolio

A modern, responsive digital portfolio website built with React, TypeScript, and Framer Motion. Features smooth animations, a clean design system, and an engaging user experience.

## 🚀 Features

- **Responsive Design** - Fully responsive layout that works seamlessly on all devices
- **Smooth Animations** - Beautiful scroll-triggered animations using Framer Motion
- **Dark Theme** - Modern dark mode design with gradient accents
- **Interactive Sections**:
  - Hero section with animated introduction
  - About section with personal information
  - Skills showcase with animated progress bars
  - Projects portfolio with hover effects
  - Contact form for inquiries

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe code
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **shadcn/ui** - Beautiful UI components
- **Lucide React** - Icon library

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <project-name>
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

5. ## 🏗️ Build for Production

**Use GitHub Codespaces**
Create an optimized production build:
```bash
npm run build
```
Preview the production build locally:
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/        # React components
│   ├── Navigation.tsx # Navigation bar
│   ├── Hero.tsx      # Hero section
│   ├── About.tsx     # About section
│   ├── Skills.tsx    # Skills section
│   ├── Projects.tsx  # Projects section
│   ├── Contact.tsx   # Contact form
│   └── ui/           # Reusable UI components
├── pages/            # Page components
├── assets/           # Images and static files
├── hooks/            # Custom React hooks
├── lib/              # Utility functions
└── index.css         # Global styles and design tokens

```

## 🎨 Customization

The design system is built with CSS custom properties and can be easily customized in:
- `src/index.css` - Color palette, gradients, and design tokens
- `tailwind.config.ts` - Tailwind configuration and theme extensions

- 📄 License

- This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
