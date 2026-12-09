
import "./Settings.css"

// Defines the available difficulty levels.
export type Difficulty = "easy" | "normal" | "hard"

// Defines the available colour themes.
export type Theme = "dark" | "light"

// Defines the properties required by the Settings component.
type SettingsProps = {
    difficulty: Difficulty
    theme: Theme
    showRemainingGuesses: boolean

    onDifficultyChange: (difficulty: Difficulty) => void
    onThemeChange: (theme: Theme) => void
    onShowRemainingGuessesChange: (show: boolean) => void
    onRestoreDefaults: () => void
    onBack: () => void
}

/**
 * Displays the settings screen for the Hangman game.
 *
 * Allows the player to customise difficulty, appearance
 * and gameplay preferences.
 *
 * @returns The rendered settings interface.
 */
export function Settings({
    difficulty,
    theme,
    showRemainingGuesses,
    onDifficultyChange,
    onThemeChange,
    onShowRemainingGuessesChange,
    onRestoreDefaults,
    onBack
}: SettingsProps) {

    return (
        <div className="settings-screen">

            {/* ==========================================
                Settings header
                ========================================== */}

            <header className="settings-header">
                <h1>Settings</h1>
                <p>Customise your gameplay experience.</p>
            </header>

            {/* ==========================================
                Gameplay settings
                ========================================== */}

            <section className="settings-card">

                <h2>Gameplay</h2>

                {/* Difficulty selection. */}
                <div className="setting-item">

                    <label htmlFor="difficulty">
                        Difficulty
                    </label>

                    <p>Choose the difficulty of the hidden words.</p>

                    <select
                        id="difficulty"
                        value={difficulty}
                        onChange={e =>
                            onDifficultyChange(
                                e.target.value as Difficulty
                            )
                        }
                    >
                        <option value="easy">
                            Easy (3–5 letters)
                        </option>

                        <option value="normal">
                            Normal (6–8 letters)
                        </option>

                        <option value="hard">
                            Hard (9+ letters)
                        </option>
                    </select>

                </div>

              {/* UPDATED: Remaining guesses counter setting. */}
<div className="setting-item">

    <label htmlFor="remaining-guesses">
        Remaining Guesses Counter
    </label>

    <p>Enable or disable the remaining guesses display.</p>

    <select
        id="remaining-guesses"
        value={showRemainingGuesses ? "enabled" : "disabled"}
        onChange={e =>
            onShowRemainingGuessesChange(
                e.target.value === "enabled"
            )
        }
    >
        <option value="enabled">Enabled</option>
        <option value="disabled">Disabled</option>
    </select>

</div>

            </section>

            {/* ==========================================
                Appearance settings
                ========================================== */}

            <section className="settings-card">

                <h2>Appearance</h2>

                {/* Colour theme selection. */}
                <div className="setting-item">

                    <label htmlFor="theme">
                        Colour Theme
                    </label>

                    <p>Choose your preferred game appearance.</p>

                    <select
                        id="theme"
                        value={theme}
                        onChange={e =>
                            onThemeChange(e.target.value as Theme)
                        }
                    >
                        <option value="dark">Dark Mode</option>
                        <option value="light">Light Mode</option>
                    </select>

                </div>

            </section>

            {/* ==========================================
                Settings navigation buttons
                ========================================== */}

            <div className="settings-buttons">

                {/* Restores the default game settings. */}
                <button
                    className="restore-button"
                    onClick={onRestoreDefaults}
                >
                    Restore Default Settings
                </button>

                {/* Returns the player to the main menu. */}
                <button
                    className="settings-back-button"
                    onClick={onBack}
                >
                    Back to Main Menu
                </button>

            </div>

            {/* Developer credits. */}
            <footer className="settings-footer">
                Developed by Shaurya Parmar
            </footer>

        </div>
    )
}
