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
 * beneath each letter. Correctly guessed letters are displayed in black.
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
    return <div style={{
        display: "flex",
        gap: ".25rem",
        fontSize: "6rem",
        fontWeight: "bold",
        textTransform: "uppercase",
        fontFamily: "monospace"
    }}>
        {/* Splits the word into individual letters and renders each letter. */}
        {wordToGuess.split("").map((letter, index) => (

            // Displays an underline beneath each letter.
            <span style={{ borderBottom: ".1em solid black" }} key={index}>
                <span style={{

                    // Reveals correctly guessed letters or the entire word.
                    visibility: guessedLetters.includes(letter) || reveal
                        ? "visible"
                        : "hidden",

                    // Displays unguessed letters in red when revealed.
                    // All other letters are displayed in black.
                    color: !guessedLetters.includes(letter) && reveal ? "red" 
                        : "black"
                }}>
                    {letter}
                </span>
            </span>
        ))}
    </div>
}