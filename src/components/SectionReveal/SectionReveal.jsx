import { useEffect, useRef } from 'react'

export default function SectionReveal({ children, delay = 0, className = '' }) {
    const ref = useRef(null)

    useEffect(() => {
        const el = ref.current
        if (!el) return
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.style.transitionDelay = delay + 's'
                    el.classList.add('in')
                    observer.unobserve(el)
                }
            },
            { threshold: 0.12 }
        )
        observer.observe(el)
        return () => observer.disconnect()
    }, [delay])

    return (
        <div ref={ref} className={`reveal ${className}`}>
            {children}
        </div>
    )
}
