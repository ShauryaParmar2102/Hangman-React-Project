# 🎮 Hangman Game

A classic Hangman game built using **React, TypeScript and Vite**. Players must guess a randomly selected word before making six incorrect guesses.

This project was developed to practise React components, state management, TypeScript, event handling and game development.

## ✨ Features

- 🎲 Random word selection
- ⌨️ Interactive on-screen keyboard
- 🖥️ Physical keyboard support
- 🎨 Dynamic Hangman drawing
- 🔤 Correct and incorrect letter tracking
- 🏆 Winning and losing conditions
- 🔄 Reset Game button
- 🔍 Automatic word reveal when the player loses
- 🧩 Reusable React components

\## 🛠️ Technologies Used

\- ⚛️ [React]\([https://react.dev/](https://react.dev/))
\- 🔷 [TypeScript]\([https://www.typescriptlang.org/](https://www.typescriptlang.org/))
\- ⚡ [Vite]\([https://vite.dev/](https://vite.dev/))
\- 🎨 [CSS]\([https://developer.mozilla.org/en-US/docs/Web/CSS](https://developer.mozilla.org/en-US/docs/Web/CSS))
\- 🌐 [HTML5]\([https://developer.mozilla.org/en-US/docs/Web/HTML](https://developer.mozilla.org/en-US/docs/Web/HTML))
\- 📄 [JSON]\([https://www.json.org/](https://www.json.org/))
\- 🐙 [Git]\([https://git-scm.com/](https://git-scm.com/)) & [GitHub]\([https://github.com/](https://github.com/))
------------------------------------------------------------------------------------------------------------------

## 🕹️ How to Play

1. Start the game.
2. Guess a letter using the on-screen or physical keyboard.
3. Correct guesses reveal letters in the hidden word.
4. Incorrect guesses add body parts to the Hangman drawing.
5. Guess the entire word before making six incorrect guesses.
6. Click **Reset Game** to start another round.

## 📁 Project Structure

| File                     | Description                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| `src/App.tsx`            | Main game component that manages game state, guesses, keyboard events and game conditions. |
| `src/HangmanDrawing.tsx` | Displays the Hangman drawing based on the number of incorrect guesses.                     |
| `src/HangmanWord.tsx`    | Displays hidden and correctly guessed letters and reveals the word when the player loses.  |
| `src/Keyboard.tsx`       | Renders the interactive on-screen keyboard and handles letter selection.                   |
| `src/wordList.json`      | Contains the words used for random word selection.                                         |
| `src/main.tsx`           | Entry point that renders the React application.                                            |
| `index.html`             | Main HTML document containing the React root element.                                      |
| `package.json`           | Defines project dependencies and available npm scripts.                                    |
| `package-lock.json`      | Records the installed dependency versions.                                                 |
| `vite.config.ts`         | Contains the Vite configuration.                                                           |
| `tsconfig.json`          | Contains TypeScript configuration settings.                                                |
| `.gitignore`             | Prevents unnecessary files and folders from being uploaded to GitHub.                      |
| `README.md`              | Contains project documentation and instructions.                                           |

## 🚀 Getting Started

### Prerequisites

Ensure the following software is installed:

- Node.js
- npm
- Git
- Visual Studio Code or another code editor

### Installation

1. Clone the repository using Git.
2. Open the project folder in your code editor.
3. Install the project dependencies using `npm install`.
4. Start the development server using `npm run dev`.
5. Open the localhost URL displayed in the terminal.

## 🧠 Skills Practised

- React component development
- TypeScript props and types
- React Hooks (`useState`, `useEffect` and `useCallback`)
- State management
- Array filtering and mapping
- Keyboard event handling
- Conditional rendering
- Game logic development
- Code documentation
- Git version control

## 🔮 Future Improvements

- [ ] 🏠 Main menu with Play, Instructions and Settings options
- [ ] ⏸️ Pause menu
- [ ] 🎚️ Easy, Medium and Hard difficulty levels
- [ ] 💡 Hint system
- [ ] 📚 Word categories
- [ ] 🔢 Remaining guesses counter
- [ ] 🏆 Score system
- [ ] 📊 Win and loss statistics
- [ ] 💾 Save player statistics using localStorage
- [ ] 🔊 Sound effects and background music
- [ ] 🌙 Dark and light mode
- [ ] ⏱️ Countdown timer
- [ ] ✨ Improved animations and transitions
- [ ] 📱 Responsive mobile layout
- [ ] 🎨 Improved user interface



## 📌 Project Status

🟢 Core game completed.

The project will continue to receive additional features, visual improvements and gameplay enhancements.

## 👨‍💻 Author

**Made by Shaurya Parmar**
