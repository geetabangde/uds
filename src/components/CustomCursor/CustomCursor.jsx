import { useEffect, useRef } from 'react'
import './CustomCursor.css'

export default function CustomCursor() {
    const dotRef = useRef(null)
    const ringRef = useRef(null)
    const mouse = useRef({ x: -100, y: -100 })
    const current = useRef({ x: -100, y: -100 })
    const rafId = useRef(null)
    const hovering = useRef(false)

    useEffect(() => {
        // Only on real pointer devices
        if (window.matchMedia('(pointer: coarse)').matches) return

        const dot = dotRef.current
        const ring = ringRef.current
        if (!dot || !ring) return

        // Show cursors
        dot.style.opacity = '1'
        ring.style.opacity = '1'

        /* ── Track mouse ── */
        const onMove = (e) => {
            mouse.current.x = e.clientX
            mouse.current.y = e.clientY
            // Dot follows instantly
            dot.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`
        }
        document.addEventListener('mousemove', onMove, { passive: true })

        /* ── Ring follows with lag ── */
        const tick = () => {
            current.current.x += (mouse.current.x - current.current.x) * 0.10
            current.current.y += (mouse.current.y - current.current.y) * 0.10
            const size = hovering.current ? 56 : 32
            const off = size / 2
            ring.style.transform = `translate(${current.current.x - off}px, ${current.current.y - off}px)`
            ring.style.width = size + 'px'
            ring.style.height = size + 'px'
            rafId.current = requestAnimationFrame(tick)
        }
        rafId.current = requestAnimationFrame(tick)

        /* ── Hover detection via delegation ── */
        const onOver = (e) => {
            const el = e.target.closest('a, button, [data-cursor]')
            if (el) {
                hovering.current = true
                dot.classList.add('is-hovering')
                ring.classList.add('is-hovering')
            }
        }
        const onOut = (e) => {
            const el = e.target.closest('a, button, [data-cursor]')
            if (el) {
                hovering.current = false
                dot.classList.remove('is-hovering')
                ring.classList.remove('is-hovering')
            }
        }
        document.addEventListener('mouseover', onOver)
        document.addEventListener('mouseout', onOut)

        /* ── Hide when leaving window ── */
        const onLeave = () => {
            dot.style.opacity = '0'
            ring.style.opacity = '0'
        }
        const onEnter = () => {
            dot.style.opacity = '1'
            ring.style.opacity = '1'
        }
        document.addEventListener('mouseleave', onLeave)
        document.addEventListener('mouseenter', onEnter)

        return () => {
            cancelAnimationFrame(rafId.current)
            document.removeEventListener('mousemove', onMove)
            document.removeEventListener('mouseover', onOver)
            document.removeEventListener('mouseout', onOut)
            document.removeEventListener('mouseleave', onLeave)
            document.removeEventListener('mouseenter', onEnter)
        }
    }, [])

    return (
        <>
            <div className="c-dot" ref={dotRef} aria-hidden="true" />
            <div className="c-ring" ref={ringRef} aria-hidden="true" />
        </>
    )
}
