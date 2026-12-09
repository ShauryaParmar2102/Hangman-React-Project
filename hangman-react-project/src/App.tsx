import { useCallback, useEffect, useState } from "react"
import { HangmanDrawing } from "./HangmanDrawing"
import { HangmanWord } from "./HangmanWord"
import { Keyboard } from "./Keyboard"
import words from "./wordList.json"
import "./App.css"

/**
 * Selects a random word from the JSON word list.
 *
 * @returns {string} A randomly selected word for the player to guess.
 */
function getWord() {
  return words[Math.floor(Math.random() * words.length)]
}

/**
 * Main component of the Hangman game.
 *
 * Manages the game state, letter guesses, keyboard events,
 * winning and losing conditions, and renders the game components.
 *
 * @returns The rendered Hangman game interface.
 */
function App() {
  // Game state
  // Stores the randomly selected word.
  const [wordToGuess, setWordToGuess] = useState(getWord)

  // Stores all letters guessed by the player.
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])

  // Filters guessed letters that are not contained in the selected word.
  const incorrectLetters = guessedLetters.filter(letter => 
    !wordToGuess.includes(letter)
  )

  // Game conditions
  // The player loses after making six incorrect guesses.
  const isLoser = incorrectLetters.length >= 6

  // The player wins when every letter in the word has been guessed.
  const isWinner = wordToGuess.split("")
  .every(letter => guessedLetters.includes(letter))

/**
 * Adds a letter to the guessed letters array.
 *
 * Prevents duplicate guesses and additional guesses
 * after the player has lost the game.
 *
 * @param {string} letter - The letter guessed by the player.
 */
const addGuessedLetter = useCallback((letter: string) => {
    setGuessedLetters(currentLetters => {
        // Prevents duplicate guesses and guesses after losing.
        if (currentLetters.includes(letter) || isLoser) return currentLetters

        // Adds the new letter to the existing guessed letters.
        return [...currentLetters, letter]
    })
}, 
[guessedLetters, isWinner, isLoser])

// Physical keyboard event listener.
useEffect(() => {
    const handler = (e: KeyboardEvent) => {
        // Converts keyboard input to lowercase.
        const key = e.key.toLowerCase()

        // Only accepts individual alphabetical characters.
        if (!key.match(/^[a-z]$/)) return

        // Prevents the browser's default keyboard behaviour.
        e.preventDefault()

        // Submits the pressed letter as a guess.
        addGuessedLetter(key)
    }

    // Registers the keyboard event listener.
    document.addEventListener("keydown", handler)

    // Removes the event listener during effect cleanup.
    return () => {
        document.removeEventListener("keydown", handler)
    }
}, [guessedLetters])

// Event listener intended to handle restarting the game.
useEffect(() => {
  const handler = (e: KeyboardEvent) => {
        // Converts the pressed key to lowercase.
        const key = e.key.toLowerCase()

        // Checks whether the pressed key matches the restart key.
        if (key !== "Enter") return

        e.preventDefault()

        // Selects a new random word.
        setWordToGuess(getWord())

        e.preventDefault()
        addGuessedLetter(key)
    }

    // Registers the restart keyboard event listener.
    document.addEventListener("keydown", handler)

    // Removes the event listener during effect cleanup.
    return () => {
        document.removeEventListener("keydown", handler)
    }
})

  /**
   * Resets the game by selecting a new random word
   * and clearing all previously guessed letters.
   */
  function resetGame() {
      setWordToGuess(getWord())
      setGuessedLetters([])
  }

  // Renders the main game container using a centred flexbox layout.
  return <div style={{
    maxWidth: "800px",
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
    margin: "0 auto",
    alignItems: "center"
  }}
  >
    {/* Displays the result when the player wins or loses. */}
    <div style={{ fontSize: "2rem", textAlign: "center" }}>
      { isWinner && "Winner! - Click Reset Game to play again" }
      { isLoser && "Nice Try - Click Reset Game to try again" }
      </div>

    {/* Draws body parts based on the number of incorrect guesses. */}
    <HangmanDrawing numberOfGuesses={incorrectLetters.length}/>

    {/* Displays guessed letters and reveals the word when the player loses. */}
    <HangmanWord 
    reveal={isLoser} 
    guessedLetters={guessedLetters} 
    wordToGuess={wordToGuess}/>

    {/* Stretches the on-screen keyboard across the available width. */}
    <div style={{alignSelf: "stretch"}}>

    {/* Passes the game state and guess handler to the keyboard component. */}
    <Keyboard
      disabled={isWinner || isLoser}

      activeLetters={guessedLetters.filter(letter =>
          wordToGuess.includes(letter)
      )}
      inactiveLetters={incorrectLetters}
      addGuessedLetter={addGuessedLetter}
/>
    </div>

    {/* Resets the game when clicked. */}
    <button onClick={resetGame} style={{
        padding: "12px 24px",
        fontSize: "1.2rem",
        backgroundColor: "#2563eb",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer"
    }}>
        Reset Game
    </button>

  </div>
}

// Exports the main application component.
export default App