import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { BottomNav } from './components/bottomnav.tsx'
import { Onboarding } from './components/onboarding.tsx'
import { PWAInstallPrompt } from './components/PWAInstallPrompt.tsx'
import { AppProvider, useApp } from './context/appcontext.tsx'
import { AuthPage } from './pages/authpage.tsx'
import { ChatPage } from './pages/chatpage.tsx'
import { GeneratePage } from './pages/generatepage.tsx'
import { HistoryPage } from './pages/historypage.tsx'
import { HomePage } from './pages/homepage.tsx'
import { ProfilePage } from './pages/profilepage.tsx'
import { SearchPage } from './pages/searchpage.tsx'
import { SettingsPage } from './pages/settingspage.tsx'
import { useMobileOptimization } from './hooks/useMobileOptimization.ts'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AppProvider>
  )
}

function AppShell() {
  const { onboardingDone, completeOnboarding } = useApp()
  useMobileOptimization()

  return (
    <>
      <Onboarding open={!onboardingDone} onComplete={completeOnboarding} />
      <PWAInstallPrompt />
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/generate" element={<GeneratePage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

function MainLayout() {
  return (
    <div className="mx-auto min-h-screen max-w-lg bg-background text-white">
      <Outlet />
      <BottomNav />
    </div>
  )
}
