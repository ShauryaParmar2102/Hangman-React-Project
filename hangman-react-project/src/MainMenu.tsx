import "./MainMenu.css"

// Defines the properties required by the main menu.
type MainMenuProps = {
    onPlay: () => void
    onInstructions: () => void
    onSettings: () => void
}

/**
 * Displays the main menu of the Hangman game.
 *
 * Allows the player to start the game, view instructions
 * and access the settings menu.
 */
export function MainMenu({
    onPlay,
    onInstructions,
    onSettings
}: MainMenuProps) {
    return (
        <div className="main-menu">

            {/* Displays the game title and subtitle. */}
            <h1>HANGMAN</h1>
            <p>Guess the word. Beat the game.</p>

            {/* Main menu navigation buttons. */}
            <div className="menu-buttons">

                <button onClick={onPlay}>
                    ▶ Play Game
                </button>

                <button onClick={onInstructions}>
                    📖 How to Play
                </button>

                <button onClick={onSettings}>
                    ⚙️ Settings
                </button>

            </div>

            {/* Displays the developer credits. */}
            <footer>
                Developed by Shaurya Parmar
            </footer>

        </div>
    )
}