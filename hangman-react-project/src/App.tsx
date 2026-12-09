import { useCallback, useEffect, useState } from "react"
import { HangmanDrawing } from "./HangmanDrawing"
import { HangmanWord } from "./HangmanWord"
import { Keyboard } from "./Keyboard"
import { MainMenu } from "./MainMenu"
import { playSound } from "./SoundManager"

import { Settings } from "./Settings"
import type { Difficulty, Theme } from "./Settings"

import words from "./wordList.json"

// Stylesheets
import "./App.css"
import "./Instructions.css"

/**
 * Selects a random word based on the selected difficulty.
 */
function getWord(difficulty: Difficulty = "normal") {

    const filteredWords = words.filter(word => {
        switch (difficulty) {
            case "easy":
                return word.length >= 3 && word.length <= 5

            case "normal":
                return word.length >= 6 && word.length <= 8

            case "hard":
                return word.length >= 9

            default:
                return true
        }
    })

    const availableWords =
        filteredWords.length > 0 ? filteredWords : words

    return availableWords[
        Math.floor(Math.random() * availableWords.length)
    ]
}

/**
 * Main component of the Hangman game.
 */
function App() {

    // ==========================================
    // Screen navigation
    // ==========================================

    const [screen, setScreen] = useState<
        "menu" | "game" | "instructions" | "settings"
    >("menu")

    // ==========================================
    // Game settings
    // ==========================================

    const [difficulty, setDifficulty] =
        useState<Difficulty>("normal")

    const [theme, setTheme] =
        useState<Theme>("dark")

    const [showRemainingGuesses, setShowRemainingGuesses] =
        useState(true)

    // Applies the selected colour theme.
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme)
    }, [theme])

    // ==========================================
    // Game state
    // ==========================================

    const [wordToGuess, setWordToGuess] = useState(
        () => getWord(difficulty)
    )

    const [guessedLetters, setGuessedLetters] =
        useState<string[]>([])

    // Identifies incorrect guesses.
    const incorrectLetters = guessedLetters.filter(letter =>
        !wordToGuess.includes(letter)
    )

    // ==========================================
    // Winning and losing conditions
    // ==========================================

    const isLoser = incorrectLetters.length >= 6

    const isWinner = wordToGuess.split("")
        .every(letter => guessedLetters.includes(letter))

    // ==========================================
    // Letter guessing functionality
    // ==========================================

    const addGuessedLetter = useCallback((letter: string) => {

        // Prevents duplicate guesses and guesses after game over.
        if (guessedLetters.includes(letter) || isLoser || isWinner)
            return

        // Plays the appropriate guessing sound.
        if (wordToGuess.includes(letter)) {
            playSound("correct")
        } else {
            playSound("incorrect")
        }

        // Adds the letter to the guessed letters array.
        setGuessedLetters(currentLetters =>
            currentLetters.includes(letter)
                ? currentLetters
                : [...currentLetters, letter]
        )

    }, [guessedLetters, isWinner, isLoser, wordToGuess])

    // ==========================================
    // Physical keyboard event listener
    // ==========================================

    useEffect(() => {

        const handler = (e: KeyboardEvent) => {

            if (screen !== "game") return

            const key = e.key.toLowerCase()

            if (!key.match(/^[a-z]$/)) return

            e.preventDefault()

            addGuessedLetter(key)
        }

        document.addEventListener("keydown", handler)

        return () => {
            document.removeEventListener("keydown", handler)
        }

    }, [screen, addGuessedLetter])

    // ==========================================
    // Restart keyboard event listener
    // ==========================================

    useEffect(() => {

        const handler = (e: KeyboardEvent) => {

            if (screen !== "game") return

            if (e.key !== "Enter") return

            if (e.target instanceof HTMLButtonElement) return

            e.preventDefault()

            playSound("reset")

            setWordToGuess(getWord(difficulty))

            setGuessedLetters([])
        }

        document.addEventListener("keydown", handler)

        return () => {
            document.removeEventListener("keydown", handler)
        }

    }, [screen, difficulty])

    // ==========================================
    // Winning and losing sound effects
    // ==========================================

    useEffect(() => {

        if (screen !== "game") return

        if (isWinner) {
            playSound("win")
        } else if (isLoser) {
            playSound("lose")
        }

    }, [isWinner, isLoser, screen])

    // ==========================================
    // Reset game functionality
    // ==========================================

    function resetGame() {

        playSound("reset")

        setWordToGuess(getWord(difficulty))

        setGuessedLetters([])
    }

    // ==========================================
    // Main menu screen
    // ==========================================

    if (screen === "menu") {
        return (
            <MainMenu
                onPlay={() => {
                    resetGame()
                    setScreen("game")
                }}
                onInstructions={() => setScreen("instructions")}
                onSettings={() => setScreen("settings")}
            />
        )
    }

    // ==========================================
    // UPDATED: Professional How to Play screen
    // ==========================================

    if (screen === "instructions") {
        return (
            <div className="instructions-screen">

                {/* Instructions header */}
                <header className="instructions-header">

                    <span className="instructions-icon">
                        📖
                    </span>

                    <h1>How to Play</h1>

                    <p>Learn the rules and master Hangman.</p>

                </header>

                {/* Main instructions card */}
                <div className="instructions-card">

                    {/* Instruction 1 */}
                    <div className="instruction-item">

                        <span className="instruction-icon">
                            🔤
                        </span>

                        <div>
                            <h3>1. Guess the hidden word</h3>

                            <p>
                                Select one letter at a time
                                to reveal the word.
                            </p>
                        </div>

                    </div>

                    {/* Instruction 2 */}
                    <div className="instruction-item">

                        <span className="instruction-icon">
                            ❤️
                        </span>

                        <div>
                            <h3>2. Watch your attempts</h3>

                            <p>
                                You lose after six
                                incorrect guesses.
                            </p>
                        </div>

                    </div>

                    {/* Instruction 3 */}
                    <div className="instruction-item">

                        <span className="instruction-icon">
                            🏆
                        </span>

                        <div>
                            <h3>3. Win the game</h3>

                            <p>
                                Reveal every letter before
                                the drawing is completed.
                            </p>
                        </div>

                    </div>

                    {/* Instruction 4 */}
                    <div className="instruction-item">

                        <span className="instruction-icon">
                            ⌨️
                        </span>

                        <div>
                            <h3>4. Choose your controls</h3>

                            <p>
                                Use your physical keyboard
                                or the on-screen keyboard.
                            </p>
                        </div>

                    </div>

                    {/* Instruction 5 */}
                    <div className="instruction-item">

                        <span className="instruction-icon">
                            🔄
                        </span>

                        <div>
                            <h3>5. Play again</h3>

                            <p>
                                Select Reset Game to start
                                with a new word.
                            </p>
                        </div>

                    </div>

                </div>

                {/* Returns the player to the main menu. */}
                <button
                    className="instructions-back-button"
                    onClick={() => setScreen("menu")}
                >
                    ← Back to Main Menu
                </button>

                {/* Developer credits */}
                <footer className="instructions-footer">
                    Developed by Shaurya Parmar
                </footer>

            </div>
        )
    }

    // ==========================================
    // Settings screen
    // ==========================================

    if (screen === "settings") {
        return (
            <Settings
                difficulty={difficulty}
                theme={theme}
                showRemainingGuesses={showRemainingGuesses}

                onDifficultyChange={setDifficulty}
                onThemeChange={setTheme}

                onShowRemainingGuessesChange={
                    setShowRemainingGuesses
                }

                onRestoreDefaults={() => {
                    setDifficulty("normal")
                    setTheme("dark")
                    setShowRemainingGuesses(true)
                }}

                onBack={() => setScreen("menu")}
            />
        )
    }

    // ==========================================
    // Gameplay screen
    // ==========================================

    return (
        <div className="game-container">

            {/* Game result message */}
            <div className="game-result">

                {isWinner &&
                    "Winner! - Click Reset Game to play again"}

                {isLoser &&
                    "Nice Try - Click Reset Game to try again"}

            </div>

            {/* Optional remaining guesses counter */}
            {showRemainingGuesses && (
                <div className="remaining-guesses">

                    Remaining Guesses: {
                        Math.max(0, 6 - incorrectLetters.length)
                    }

                </div>
            )}

            {/* Hangman drawing */}
            <div className="drawing-container">

                <HangmanDrawing
                    numberOfGuesses={incorrectLetters.length}
                />

            </div>

            {/* Hidden word */}
            <HangmanWord
                reveal={isLoser}
                guessedLetters={guessedLetters}
                wordToGuess={wordToGuess}
            />

            {/* On-screen keyboard */}
            <div className="game-keyboard">

                <Keyboard
                    disabled={isWinner || isLoser}

                    activeLetters={guessedLetters.filter(letter =>
                        wordToGuess.includes(letter)
                    )}

                    inactiveLetters={incorrectLetters}

                    addGuessedLetter={addGuessedLetter}
                />

            </div>

            {/* Gameplay navigation buttons */}
            <div className="game-buttons">

                <button
                    className="game-button"
                    onClick={resetGame}
                >
                    Reset Game
                </button>

                <button
                    className="game-button"
                    onClick={() => setScreen("menu")}
                >
                    Back to Main Menu
                </button>

            </div>

        </div>
    )
}

export default App
