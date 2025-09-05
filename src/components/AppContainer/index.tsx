import React from 'react'
import { Sidebar } from '../Sidebar'
import { useAppContainer } from './hooks'

interface AppContainerProps {
  children: React.ReactNode
}

export function AppContainer({ children }: AppContainerProps) {
  const { isHome, isNotFound } = useAppContainer()

  return (
    <div className="min-h-screen md:flex overflow-hidden">
      <div
        className={`${
          isNotFound
            ? 'hidden'
            : isHome
              ? 'block w-full md:w-[320px]'
              : 'hidden md:block md:w-[320px]'
        }`}
      >
        <Sidebar />
      </div>
      <main
        className={`flex-1 bg-gray-50 p-8 ${
          isHome ? 'hidden md:block' : 'block'
        }`}
      >
        {children}
      </main>
    </div>
  )
}
