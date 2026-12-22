import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Phones and iPads have no mouse to hover with, so the pictures get their movement from
// scrolling instead: each one starts a little zoomed in and settles as it comes up the screen.
// The frame around the picture must have overflow: hidden. Nothing changes on a desktop.
const TOUCH_SCREENS = '(max-width: 1180px) and (prefers-reduced-motion: no-preference), (hover: none) and (prefers-reduced-motion: no-preference)'

export default function useTouchImageMotion(selector, pageKey) {
    useEffect(() => {
        const mm = gsap.matchMedia()

        mm.add(TOUCH_SCREENS, () => {
            document.querySelectorAll(selector).forEach((img) => {
                gsap.set(img, { transition: 'none' })       // a CSS hover transition would lag behind the scroll
                gsap.fromTo(img,
                    { scale: 1.18 },
                    {
                        scale: 1,
                        ease: 'none',
                        scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'center 40%', scrub: true },
                    }
                )
            })
        })

        return () => mm.revert()
    }, [selector, pageKey])
}
