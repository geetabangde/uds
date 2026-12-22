// A tiny shared state so other parts of the page (the hero button) can show whether the
// music is on, and ask the music player to switch on or off.
//
//   soundStore.get()        -> { playing, hint }
//   soundStore.subscribe(f) -> calls f when it changes, returns an "unsubscribe" function
//   toggleSound()           -> same as pressing the floating sound button

const listeners = new Set()
let state = { playing: false, hint: false }

export const soundStore = {
    get: () => state,
    set(next) {
        if (next.playing === state.playing && next.hint === state.hint) return
        state = { ...state, ...next }
        listeners.forEach((listener) => listener())
    },
    subscribe(listener) {
        listeners.add(listener)
        return () => listeners.delete(listener)
    },
}

export const SOUND_TOGGLE_EVENT = 'uds:sound-toggle'

// Must be called from a click or tap, so the browser allows the sound to start
export function toggleSound() {
    window.dispatchEvent(new Event(SOUND_TOGGLE_EVENT))
}
