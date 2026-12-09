
// Defines the props required by the HangmanWord component.
type HangmanWordProps = {
    reveal?: boolean // Determines whether the entire word is revealed
    guessedLetters: string[] // Stores the letters guessed by the player
    wordToGuess: string // The current word the player needs to guess
}

/**
 * Displays the word that the player needs to guess in the Hangman game.
 *
 * Splits the word into individual letters and displays an underline
 * beneath each letter. Correctly guessed letters adapt to the selected theme.
 * Unguessed letters remain hidden until the reveal property is enabled.
 * When the word is revealed, unguessed letters are displayed in red.
 *
 * @param guessedLetters - An array of letters guessed by the player.
 * @param wordToGuess - The current word the player needs to guess.
 * @param reveal - Determines whether all letters should be revealed.
 * @returns The Hangman word display with revealed and hidden letters.
 */
export function HangmanWord({
    guessedLetters,
    wordToGuess,
    reveal = false
}: HangmanWordProps) {

    // Creates a horizontal layout for displaying the letters.
    // UPDATED: Creates a responsive layout for displaying letters.
    return <div style={{
        display: "flex",
        gap: ".25rem",

        // UPDATED: Adjusts the letter size based on screen width.
        fontSize: "clamp(1.2rem, 4vw, 4rem)",

        fontWeight: "bold",
        textTransform: "uppercase",
        fontFamily: "monospace",

        // NEW: Allows longer words to wrap onto another line.
        flexWrap: "wrap",

        // NEW: Keeps the letters centred.
        justifyContent: "center",

        // NEW: Prevents horizontal overflow.
        maxWidth: "100%"
    }}>
        {/* Splits the word into individual letters and renders each letter. */}
        {wordToGuess.split("").map((letter, index) => (

            // UPDATED: Underline colour adapts to the selected theme.
            <span style={{
                borderBottom: ".1em solid var(--underline-color)"
            }} key={index}>
                <span style={{

                    // Reveals correctly guessed letters or the entire word.
                    visibility: guessedLetters.includes(letter) || reveal
                        ? "visible"
                        : "hidden",

                    // UPDATED: Letter colours adapt to the selected theme.
                    // Unguessed letters remain red when revealed.
                    color: !guessedLetters.includes(letter) && reveal
                        ? "var(--incorrect-word-color)"
                        : "var(--word-color)"
                }}>
                    {letter}
                </span>
            </span>
        ))}
    </div>
}
