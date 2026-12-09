import styles from "./keyboard.module.css"

// Contains all 26 letters of the alphabet used to generate the keyboard.
const KEYS = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
]

// Defines the props required by the Keyboard component.
type KeyboardProps = {
    activeLetters: string[] // Correctly guessed letters
    disabled: boolean // Whether the entire keyboard is disabled
    inactiveLetters: string[] // Incorrectly guessed letters
    addGuessedLetter: (letter: string) => void // Handles letter guesses
}

/**
 * Renders an interactive on-screen keyboard for the Hangman game.
 *
 * Displays all 26 letters of the alphabet in a responsive grid.
 * Correct and incorrect guesses receive different CSS styles.
 * Previously guessed letters are disabled to prevent duplicate guesses.
 * The entire keyboard can also be disabled when the game ends.
 *
 * @param activeLetters - An array of correctly guessed letters.
 * @param disabled - Determines whether the entire keyboard is disabled.
 * @param inactiveLetters - An array of incorrectly guessed letters.
 * @param addGuessedLetter - Callback function used to submit a letter guess.
 * @returns The rendered Hangman keyboard component.
 */
export function Keyboard({ 
    activeLetters, 
    disabled = false,
    inactiveLetters, 
    addGuessedLetter }: KeyboardProps) {
    return (
        // Creates a responsive grid layout for the keyboard buttons.
        <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(75px, 1fr))",
            gap: ".5rem",
        }}>
            {/* Generates a button for each letter of the alphabet. */}
            {KEYS.map(key => {

                // Checks whether the letter has been guessed correctly.
                const isActive = activeLetters.includes(key)

                // Checks whether the letter has been guessed incorrectly.
                const isInActive = inactiveLetters.includes(key)

                // Renders the button with styling based on its guess status.
                return (
                    <button
                        // Submits the selected letter when clicked.
                        onClick={() => addGuessedLetter(key)}

                        // Applies CSS classes based on the letter's status.
                        className={`${styles.btn} ${isActive ? styles.active : ""}
                        ${
                            isInActive ? styles.inactive : ""
                        }`}

                        // Prevents duplicate guesses and input after the game ends.
                        disabled={isInActive || isActive || disabled}

                        // Provides a unique identifier for each React element.
                        key={key}
                    >
                        {key}
                    </button>
                )
            })}
        </div>
    )
}