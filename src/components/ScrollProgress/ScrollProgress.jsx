import { useEffect, useRef } from 'react'
import './ScrollProgress.css'

export default function ScrollProgress() {
    const barRef = useRef(null)

    useEffect(() => {
        const onScroll = () => {
            const scrolled = window.scrollY
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight
            const progress = maxScroll ? (scrolled / maxScroll) * 100 : 0
            if (barRef.current) barRef.current.style.width = progress + '%'
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <div className="scroll-progress" aria-hidden="true">
            <div className="scroll-progress__bar" ref={barRef} />
        </div>
    )
}
