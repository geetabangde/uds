import { useEffect, useRef } from 'react'
import { useLoader } from '../../context/LoaderContext'
import logo from '../../../Logo-01.png'
import './Loader.css'

export default function Loader() {
    const { loading } = useLoader()
    const loaderRef = useRef(null)
    const progressRef = useRef(null)
    const counterRef = useRef(null)
    const textRef = useRef(null)

    useEffect(() => {
        if (!loading) {
            const el = loaderRef.current
            if (el) {
                el.style.transition = 'transform 1s cubic-bezier(0.76, 0, 0.24, 1)'
                el.style.transform = 'translateY(-100%)'
            }
        }
    }, [loading])

    useEffect(() => {
        let count = 0
        const interval = setInterval(() => {
            count += Math.random() * 3 + 1
            if (count >= 100) count = 100
            if (counterRef.current) counterRef.current.textContent = Math.floor(count)
            if (progressRef.current) progressRef.current.style.width = count + '%'
            if (count >= 100) clearInterval(interval)
        }, 30)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="loader" ref={loaderRef}>
            <div className="loader__inner">
                <div className="loader__logo" ref={textRef}>
                    <img src={logo} alt="UDS" className="loader__logo-img" />
                </div>
                {/* <div className="loader__tagline">Unscrambled Design Studio</div> */}
            </div>
            <div className="loader__progress-wrap">
                <div className="loader__progress" ref={progressRef} />
            </div>
            <div className="loader__counter">
                <span ref={counterRef}>0</span>
                <span>%</span>
            </div>
            <div className="loader__lines">
                <span /><span />
            </div>
        </div>
    )
}
