import React from 'react';
import { Toaster } from 'sonner';

export default function Layout({ children, currentPageName }) {
    // Don't show any layout wrapper for public pages - they have their own navbars
    return (
        <>
            <style>{`
                :root {
                    --background: 15 23 42;
                    --foreground: 248 250 252;
                }
                
                body {
                    font-family: 'Inter', system-ui, -apple-system, sans-serif;
                }
                
                /* Custom scrollbar */
                ::-webkit-scrollbar {
                    width: 8px;
                    height: 8px;
                }
                
                ::-webkit-scrollbar-track {
                    background: rgb(15 23 42);
                }
                
                ::-webkit-scrollbar-thumb {
                    background: rgb(71 85 105);
                    border-radius: 4px;
                }
                
                ::-webkit-scrollbar-thumb:hover {
                    background: rgb(100 116 139);
                }
                
                /* Selection color */
                ::selection {
                    background: rgba(147, 51, 234, 0.3);
                    color: white;
                }
            `}</style>
            <Toaster 
                position="top-right" 
                toastOptions={{
                    style: {
                        background: '#1e293b',
                        color: '#f8fafc',
                        border: '1px solid #334155',
                    },
                }}
            />
            {children}
        </>
    );
}