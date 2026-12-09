# 🎮 Hangman Game

A classic Hangman game built using **React, TypeScript and Vite**. Players must guess a randomly selected word before making six incorrect guesses.

This project was developed to practise React components, state management, TypeScript, event handling and game development.

## ✨ Features

- 🎲 Random word selection
- 🏠 Main menu with Play, How to Play and Settings
- 📖 Professionally designed instructions screen
- ⚙️ Customisable game settings
- 🎚️ Easy, Normal and Hard difficulty levels
- 🌙 Light and Dark Mode switching
- 🔢 Optional remaining guesses counter
- 🔊 Correct and incorrect guess sound effects
- 🎵 Winning, losing and reset sound effects
- ⌨️ Interactive on-screen keyboard
- 🖥️ Physical keyboard support
- 🎨 Dynamic Hangman drawing
- 🔤 Correct and incorrect letter tracking
- 🏆 Winning and losing conditions
- 🔄 Reset Game button
- ↩️ Enter key restart support
- 🔍 Automatic word reveal when the player loses
- 🧩 Reusable React components
- 🟢 Colour-coded keyboard buttons
- ✨ Keyboard hover effects and animations
- 📱 Responsive gameplay layout
- 🔧 Restore Default Settings functionality

## 📸 Screenshots

<img width="1917" height="865" alt="image" src="https://github.com/user-attachments/assets/1b85663c-47af-4bf5-99ab-2db1a9698ff1" />

<img width="1901" height="873" alt="image" src="https://github.com/user-attachments/assets/bf99d2f0-f3b0-4f98-948c-cd82f6ed126d" />

<img width="1917" height="866" alt="image" src="https://github.com/user-attachments/assets/f4bc5b60-2b1f-40c0-ac0b-109713aa2dfe" />

<img width="1917" height="871" alt="image" src="https://github.com/user-attachments/assets/bdc25707-8210-4e56-839b-8eab61a25cb5" />

<img width="1917" height="872" alt="image" src="https://github.com/user-attachments/assets/5dd74f0e-0f7f-4b8a-b98f-648bca25996a" />

<img width="1916" height="862" alt="image" src="https://github.com/user-attachments/assets/7a977927-00b5-4bfb-ab19-3e8233c8201c" />


## 🛠️ Technologies Used

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![JSON](https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white)](https://www.json.org/)
[![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)](https://git-scm.com/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/)

## 🕹️ How to Play

1. Select **Play Game** from the main menu.
2. Guess a letter using the on-screen or physical keyboard.
3. Correct guesses reveal letters in the hidden word.
4. Incorrect guesses add body parts to the Hangman drawing.
5. Guess the entire word before making six incorrect guesses.
6. Click **Reset Game** or press Enter when no button is focused to start another round.
7. Return to the main menu to access instructions or customise your settings.

## ⚙️ Game Settings

| Setting | Available Options |
|---------|-------------------|
| Difficulty | Easy (3–5 letters), Normal (6–8 letters), Hard (9+ letters) |
| Colour Theme | Light Mode, Dark Mode |
| Remaining Guesses Counter | Enabled, Disabled |
| Restore Default Settings | Restores the original game settings |

## 🔊 Sound Effects

The game uses the HTML Audio API to provide audio feedback during gameplay.

- Correct letter guesses
- Incorrect letter guesses
- Winning the game
- Losing the game
- Restarting the game

## 📁 Project Structure

| File | Description |
|------|-------------|
| `src/App.tsx` | Manages game state, screen navigation, settings, keyboard events, sound effects and game conditions. |
| `src/App.css` | Contains global styling, colours and game layout styles. |
| `src/HangmanDrawing.tsx` | Displays the Hangman drawing based on incorrect guesses. |
| `src/HangmanWord.tsx` | Displays hidden and correctly guessed letters. |
| `src/Keyboard.tsx` | Renders the interactive keyboard and handles letter selection. |
| `src/keyboard.module.css` | Contains keyboard colours, button styling and animations. |
| `src/wordList.json` | Contains the words used for random word selection. |
| `src/main.tsx` | Entry point that renders the React application. |
| `src/assets/` | Stores application assets. |
| `src/MainMenu.tsx` | Displays the main menu and handles screen navigation. |
| `src/MainMenu.css` | Contains main menu styling and animations. |
| `src/Settings.tsx` | Provides customisable difficulty, theme and gameplay settings. |
| `src/Settings.css` | Contains settings screen styling. |
| `src/Instructions.css` | Contains How to Play screen styling and responsive layouts. |
| `src/SoundManager.ts` | Provides reusable sound effect playback functionality. |
| `public/sounds/` | Contains WAV audio files used for game sound effects. |
| `public/` | Contains publicly accessible static assets. |
| `index.html` | Main HTML document containing the React root element. |
| `package.json` | Defines project dependencies and npm scripts. |
| `package-lock.json` | Records dependency versions for consistent installations. |
| `vite.config.ts` | Contains the Vite configuration. |
| `tsconfig.json` | Contains TypeScript configuration settings. |
| `eslint.config.js` | Contains code quality and linting rules. |
| `.gitignore` | Excludes unnecessary files and folders from version control. |
| `README.md` | Contains project documentation and instructions. |

## 🚀 Getting Started

### 📋 Prerequisites

Ensure you have the following tools installed before running the game:

| Tool | Description |
|------|-------------|
| 🟢 Node.js | Required to run the development environment. |
| 📦 npm | Installs and manages project dependencies. Included with Node.js. |
| 🔶 Git | Used to clone the repository and manage version control. |
| 💻 Visual Studio Code | Recommended code editor for running and modifying the project. |

### 📥 Installation

1. Clone the repository using Git or download it as a ZIP file.
2. Extract the ZIP file if necessary.
3. Open the repository in Visual Studio Code.
4. Locate the project subfolder containing `package.json`.
5. Right-click that folder and select **Open in Integrated Terminal**.
6. Install the required dependencies:

   ```bash
   npm install
   ```

### ▶️ Starting the Game

1. Ensure your terminal is inside the directory containing `package.json`.
2. Start the Vite development server:

   ```bash
   npm run dev
   ```

3. Open the localhost URL displayed in the terminal.
4. Enjoy playing Hangman!

### ⚠️ Troubleshooting

If you receive an `ENOENT` error when running `npm run dev`, your terminal may be in the wrong directory.

To resolve this issue:

1. Locate the folder containing `package.json`.
2. Right-click the folder in the VS Code Explorer.
3. Select **Open in Integrated Terminal**.
4. Run the following command again:

   ```bash
   npm run dev
   ```

Make sure you are inside the actual React project folder, not the parent repository folder.

## 🧠 Skills Practised

- React component development
- TypeScript props and types
- React Hooks (`useState`, `useEffect` and `useCallback`)
- State management
- Component communication through props
- Callback functions
- Array filtering and mapping
- Random word generation
- Difficulty-based word filtering
- Keyboard event handling
- Event listener registration and cleanup
- Conditional rendering
- Screen navigation
- Game logic development
- Winning and losing condition validation
- Duplicate guess prevention
- HTML Audio API
- Sound effect integration
- Reusable utility functions
- CSS custom properties
- Dynamic theme switching
- CSS Flexbox and Grid
- Responsive web design
- CSS styling and animations
- Media queries
- User interface design
- Separation of concerns
- Modular code organisation
- Browser Developer Tools
- Debugging and troubleshooting
- Functional testing
- AI-assisted software development
- Code documentation
- Technical documentation using Markdown
- Git and GitHub version control

## 🔮 Future Improvements

### Completed Improvements

- [x] 🏠 Main menu with Play, Instructions and Settings
- [x] 🎚️ Easy, Normal and Hard difficulty levels
- [x] 🔢 Optional remaining guesses counter
- [x] 🔊 Gameplay sound effects
- [x] 🌙 Dark and Light Mode switching
- [x] ✨ Additional animations and transitions
- [x] 📱 Responsive gameplay layout
- [x] 🎨 Professional user interface improvements
- [x] 📖 Redesigned How to Play screen
- [x] ⚙️ Restore Default Settings functionality

### Potential Future Improvements

- [ ] ⏸️ Pause menu
- [ ] 💡 Hint system
- [ ] 📚 Word categories
- [ ] 🏆 Score system
- [ ] 📊 Win and loss statistics
- [ ] 💾 Save player statistics using localStorage
- [ ] 💾 Save game settings using localStorage
- [ ] 🎵 Background music
- [ ] ⏱️ Countdown timer

## 👨‍💻 Author

**Made by Shaurya Parmar**
