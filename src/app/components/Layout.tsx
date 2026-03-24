import React, { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
  footer?: ReactNode;
}

export function Layout({ children, footer }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex flex-col overflow-x-hidden">
      {/* Background Logo Watermark */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none opacity-5 z-0">
        <svg
          viewBox="0 0 200 200"
          className="w-64 h-64 md:w-96 md:h-96"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* CBIC Logo Representation - Ashoka Pillar style emblem */}
          <circle cx="100" cy="100" r="80" fill="#1e40af" />
          <circle cx="100" cy="100" r="70" fill="#3b82f6" />
          <circle cx="100" cy="100" r="60" fill="#60a5fa" />
          <rect x="90" y="60" width="20" height="80" fill="#1e40af" />
          <circle cx="100" cy="60" r="15" fill="#fbbf24" />
          <circle cx="100" cy="140" r="15" fill="#fbbf24" />
        </svg>
      </div>

      {/* Main Content */}
      <div className="flex-1 relative z-10 flex flex-col">
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-700 via-blue-600 to-blue-700 text-white py-4 md:py-6 px-4 shadow-lg">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-xl md:text-2xl font-bold mb-1 md:mb-2">
              Indian Customs - Passenger Feedback System
            </h1>
            <p className="text-xs md:text-sm text-blue-100">
              An initiative by Kolkata Customs Zone
            </p>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-4 py-6 md:py-8">
          <div className="max-w-2xl mx-auto">
            {children}
          </div>
        </main>

        {/* Footer */}
        {footer && (
          <footer className="bg-gray-100 border-t border-gray-200 py-3 md:py-4 px-4">
            <div className="max-w-2xl mx-auto text-center text-xs md:text-sm text-gray-600">
              {footer}
            </div>
          </footer>
        )}
      </div>
    </div>
  );
}