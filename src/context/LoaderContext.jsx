import { createContext, useContext, useState, useEffect } from 'react'

const LoaderContext = createContext(null)

export function LoaderProvider({ children }) {
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Simulate asset loading — 3s loader
        const timer = setTimeout(() => setLoading(false), 3200)
        return () => clearTimeout(timer)
    }, [])

    return (
        <LoaderContext.Provider value={{ loading, setLoading }}>
            {children}
        </LoaderContext.Provider>
    )
}

export function useLoader() {
    return useContext(LoaderContext)
}
