"use client";

import { ReactNode } from "react";
import { RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { WagmiProvider } from "wagmi";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { config } from "@/lib/wagmi";
import "@rainbow-me/rainbowkit/styles.css";
import "../styles/globals.css";

const queryClient = new QueryClient();

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-slate-900 to-slate-800 min-h-screen">
        <WagmiProvider config={config}>
          <QueryClientProvider client={queryClient}>
            <RainbowKitProvider>
              <header className="bg-slate-900 border-b border-slate-700 px-4 py-4">
                <div className="max-w-6xl mx-auto">
                  <h1 className="text-3xl font-bold text-white mb-2">
                    🤝 Balancer Charity Vault
                  </h1>
                  <p className="text-slate-400">
                    Stake BPT, earn BAL, donate to charity
                  </p>
                </div>
              </header>
              <main className="max-w-6xl mx-auto px-4 py-8">
                {children}
              </main>
            </RainbowKitProvider>
          </QueryClientProvider>
        </WagmiProvider>
      </body>
    </html>
  );
}
