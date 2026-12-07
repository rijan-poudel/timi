'use client'

import { ChatInterface } from '@/components/chat/chat-interface'
import { useSettingsStore } from '@/store/settings-store'
import { useEffect } from 'react'

function InitializeDefaults() {
  useEffect(() => {
    const { updateProvider, updateModel, apiKeys } = useSettingsStore.getState()
    
    // Default to UnoRouter with free model for all users
    updateProvider('openrouter')
    updateModel('openrouter', 'meta-llama/llama-3.1-8b-instruct:free')
    
    // If user provides an API key later, they can switch providers/models
  }, [])
  
  return null
}

export default function Home() {
  return (
    <main className="h-screen w-full">
      <InitializeDefaults />
      <ChatInterface />
    </main>
  )
}
