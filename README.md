# 🚀 AI Website Builder

[![Next.js](https://img.shields.io/badge/Next.js-16.2.6-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-blue?style=for-the-badge&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

A powerful, intelligent, and highly interactive drag-and-drop website builder powered by generative AI. It allows users to design, customize, and export full production-ready websites in seconds using a sophisticated AI assistant integrating both Gemini API and local Ollama models.

---

## 🌟 Key Features

- **Generative AI Integration**: Generate entire page layouts, components, and styling with prompt-driven commands using Ollama and Gemini models.
- **Drag & Drop Editor**: Highly responsive drag-and-drop interface powered by `@dnd-kit` for intuitive layout arrangements.
- **Cloud Storage & Sync**: Seamless backend integration with **Supabase** for user authentication and project state management, plus **AWS S3** for secure asset storage and media handling.
- **Code Export**: 1-click export of your generated web projects into `.zip` packages via `jszip` and `file-saver` to immediately deploy your designs.
- **Modern UI/UX**: Built with elegant and accessible UI components, animated natively with **Framer Motion**, and stylized with the latest **Tailwind CSS v4**.

## 🏗️ Technology Stack

- **Frontend**: [Next.js 16 (App Router)](https://nextjs.org/) & [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/), `clsx`, `tailwind-merge`
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Drag and Drop**: [@dnd-kit](https://dndkit.com/)
- **Backend/BaaS**: [Supabase](https://supabase.com/)
- **Cloud/Object Storage**: [AWS S3](https://aws.amazon.com/s3/)
- **AI Services**: Internal Generation Services (`@google/genai` / Ollama implementations)

## 📂 Project Structure

```text
├── src/
│   ├── app/            # Next.js App Router pages (Dashboard, Builder, etc.)
│   ├── components/     # React Components
│   │   ├── auth/       # Authentication and login components
│   │   ├── editor/     # Core Website Editor / Canvas and Toolbars
│   │   ├── layout/     # Structural layout components
│   │   ├── shared/     # Generic reusable components
│   │   └── ui/         # Base UI components (buttons, inputs, dialogs)
│   ├── context/        # React Context API providers
│   ├── hooks/          # Custom reusable React hooks
│   ├── lib/            # Utility functions and library configurations
│   ├── services/       # External Integrations
│   │   ├── ai/         # System prompts, Gemini, and Ollama integration
│   │   ├── cloud/      # S3 and Supabase utilities
│   │   └── export/     # JSZip packaging and saving scripts
│   └── types/          # Global TypeScript interfaces and definitions
```

## 🚀 Getting Started

Follow these detailed instructions to set up the project locally.

### Prerequisites

Ensure you have the following installed on your machine:
- **Node.js**: `v20.x` or higher (we recommend using [nvm](https://github.com/nvm-sh/nvm))
- **npm**, **yarn**, or **pnpm** (the project uses `package-lock.json`, so `npm` is recommended)

### Installation Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/ai-builder.git
   cd ai-builder
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory based on your specific requirements. You will need to populate it with your specific API keys and connection strings.
   
   *Example `.env.local`:*
   ```env
   # Supabase Keys
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

   # AWS S3 Configuration
   AWS_ACCESS_KEY_ID=your_aws_access_key
   AWS_SECRET_ACCESS_KEY=your_aws_secret_key
   AWS_REGION=your_aws_region
   AWS_S3_BUCKET_NAME=your_s3_bucket_name

   # AI Integration
   GEMINI_API_KEY=your_gemini_api_key
   # OLLAMA_HOST=http://localhost:11434 (Optional if running local Ollama models)
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open the application:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser to view the application!

## 🛠️ Usage Guide

- **Dashboard**: Upon logging in, you'll enter the Dashboard. Here, you can manage your projects, view recent generations, or create a new blank project.
- **AI Generation**: In the builder interface, utilize the AI sidebars and toolbars (`EditorSidebar`, `EditorToolbar`) to describe the layout or specific component you want to generate.
- **Drag-and-Drop Editing**: Select components generated by the AI and drag them directly onto the canvas. Rearrange them seamlessly to achieve the perfect design.
- **Exporting**: Once your web project is complete, click the **Export** button. The application will compile your structure into frontend code and provide a downloadable `.zip` file.

## 📦 Build for Production

To create an optimized production build, run:
```bash
npm run build
```

To test the generated production server locally:
```bash
npm run start
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to check out the issues page if you want to contribute.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
