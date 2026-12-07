import './MarqueeText.css'

export default function MarqueeText({ text, speed = 30, className = '' }) {
    const items = Array(6).fill(text)

    return (
        <div className={`marquee ${className}`} aria-hidden="true">
            <div className="marquee__track" style={{ '--speed': speed + 's' }}>
                {items.map((t, i) => (
                    <span key={i} className="marquee__item">
                        {t}
                        <span className="marquee__dot">•</span>
                    </span>
                ))}
                {/* Duplicate for seamless loop */}
                {items.map((t, i) => (
                    <span key={`b${i}`} className="marquee__item">
                        {t}
                        <span className="marquee__dot">•</span>
                    </span>
                ))}
            </div>
        </div>
    )
}
