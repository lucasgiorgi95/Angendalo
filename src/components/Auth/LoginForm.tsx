'use client'

import React, { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function LoginForm() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)   

    const handleLogin = async (e: React.FormEvent) => {
      e.preventDefault()
      setLoading(true)
      setError("")
    
      if (!email || !password) {
        setError("Por favor ingresá tu email y contraseña.")
        setLoading(false)
        return
      }
    
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
    
      if (loginError) {
        setError("Email o contraseña incorrectos.")
        setLoading(false)
        return
      }
    
      const { error: userError } = await supabase.auth.getUser()
      if (userError) {
        setError("Error al obtener el usuario.")
        setLoading(false)
        return
      }
      setLoading(false)
      setTimeout(() => {
        window.location.href = "/user" 
      }, 500)
    }
    
    return (
        <form onSubmit={handleLogin} className='flex flex-col gap-4 max-w-sm mx-auto'>
            <h1 className='text-2xl text-gray-700 font-bold text-center'> Iniciar Sesion</h1>

            <input type="email"
                placeholder='Email'
                className='p-2 border rounded text-gray-700'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input type="password"
                placeholder='Contraseña'
                className='p-2 border rounded text-gray-700'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            {error && <p className='text-red-500'>{error}</p>}
           <button type='submit' className='bg-blue-500 text-gray-700 p-2 rounded disabled:opacity-50 ' disabled={loading}>
                Iniciar Sesion
            </button> 
            <p className='text-center text-sm text-gray-500'>
                <a href="#">

                Olvidaste tu contraseña?
                </a>
            </p>

        </form>
    )
}