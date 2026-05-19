import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { GenerationResult } from '../ai/GenerationService';

export class ExportService {
  static async exportToNextjs(project: GenerationResult) {
    const zip = new JSZip();

    // Project structure
    zip.file("package.json", JSON.stringify({
      name: project.title.toLowerCase().replace(/\s+/g, '-'),
      version: "0.1.0",
      private: true,
      scripts: {
        "dev": "next dev",
        "build": "next build",
        "start": "next start"
      },
      dependencies: {
        "next": "latest",
        "react": "latest",
        "react-dom": "latest",
        "lucide-react": "latest",
        "framer-motion": "latest",
        "clsx": "latest",
        "tailwind-merge": "latest"
      },
      devDependencies: {
        "typescript": "latest",
        "@types/node": "latest",
        "@types/react": "latest",
        "tailwindcss": "latest",
        "postcss": "latest",
        "autoprefixer": "latest"
      }
    }, null, 2));

    zip.file("tailwind.config.js", `
      /** @type {import('tailwindcss').Config} */
      module.exports = {
        content: [
          "./src/**/*.{js,ts,jsx,tsx}",
        ],
        theme: {
          extend: {
            colors: ${JSON.stringify(project.designSystem?.colors || {}, null, 2)}
          },
        },
        plugins: [],
      }
    `);

    // App Directory
    const app = zip.folder("src/app");
    app?.file("layout.tsx", `
      import type { Metadata } from 'next'
      import './globals.css'

      export const metadata: Metadata = {
        title: '${project.title}',
        description: '${project.description}',
      }

      export default function RootLayout({ children }: { children: React.ReactNode }) {
        return (
          <html lang="en">
            <body>{children}</body>
          </html>
        )
      }
    `);

    app?.file("page.tsx", `
      import { MainContent } from '../components/MainContent'

      export default function Home() {
        return <MainContent />
      }
    `);

    // Components
    const components = zip.folder("src/components");
    components?.file("MainContent.tsx", `
      "use client";
      import React from 'react';
      import * as Icons from 'lucide-react';

      export const MainContent = () => {
        return (
          <>
            ${project.jsx}
          </>
        );
      }
    `);

    const blob = await zip.generateAsync({ type: "blob" });
    saveAs(blob, `${project.title.toLowerCase().replace(/\s+/g, '-')}.zip`);
  }
}
