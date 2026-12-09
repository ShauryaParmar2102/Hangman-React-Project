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

## 🛠️ Technologies Used

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![JSON](https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white)](https://www.json.org/)
[![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)](https://git-scm.com/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/)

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

### 📋 Prerequisites

Ensure the following software is installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/)

### 📥 Installation

## 🚀 Getting Started

### 📋 Prerequisites

Ensure the following software is installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/)

### 📥 Installation

1. Clone the repository using Git or download it as a ZIP file.
2. Open the downloaded repository in Visual Studio Code.
3. Locate the project subfolder containing `package.json`.
4. Right-click that folder and select **Open in Integrated Terminal**.
5. Install the required dependencies:

   ```bash
   npm install
   ```

### ▶️ Starting the Game

1. Ensure your terminal is in the directory containing `package.json`.
2. Start the Vite development server:

   ```bash
   npm run dev
   ```

3. Open the localhost URL displayed in the terminal.
4. Enjoy playing Hangman!

### ⚠️ Troubleshooting

If you receive an `ENOENT` error when running `npm run dev`,
your terminal may be in the wrong directory.

To resolve this issue:

1. Locate the folder containing `package.json`.
2. Right-click the folder in the VS Code Explorer.
3. Select **Open in Integrated Terminal**.
4. Run `npm run dev` again.

Make sure you are inside the actual React project folder,
not the parent repository folder.

### 🎮 Starting the Game

1. Ensure your terminal is inside the folder containing `package.json`.
2. Run the following command:

   npm run dev

3. Open the localhost URL displayed in the terminal.
4. Enjoy playing Hangman!

### ⚠️ Troubleshooting

If you encounter an `ENOENT` error when running
`npm run dev`, your terminal may be in the wrong directory.

To resolve this issue:

1. Locate the folder containing `package.json`.
2. Right-click the folder in Visual Studio Code.
3. Select **Open in Integrated Terminal**.
4. Run `npm run dev` again.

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

## 👨‍💻 Author

**Made by Shaurya Parmar**
