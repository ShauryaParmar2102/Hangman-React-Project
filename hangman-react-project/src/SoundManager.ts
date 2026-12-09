// Defines the available game sound effects.
type SoundEffect =
    | "click"
    | "correct"
    | "incorrect"
    | "win"
    | "lose"
    | "reset"

/**
 * Plays the specified game sound effect.
 */
export function playSound(sound: SoundEffect) {

    const audio = new Audio(
        `${import.meta.env.BASE_URL}sounds/${sound}.wav`
    )

    // Sets the sound volume to 50%.
    audio.volume = 0.5

    // Plays the sound and handles playback errors.
    audio.play().catch(error => {
        console.error("Sound playback failed:", error)
    })
}