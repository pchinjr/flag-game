# State Flag Quiz Game 🏴

An interactive web-based quiz game that tests your knowledge of U.S. state flags using vanilla JavaScript and modern web technologies.

## Features

- **50 State Flags**: Complete collection of all U.S. state flags with high-quality SVG images
- **Interactive Quiz**: 10 randomly selected questions per game
- **Multiple Choice**: 4 options per question with one correct answer
- **Hint System**: Get helpful hints about each flag's unique features
- **Keyboard Navigation**: Use number keys (1-4) to select answers, 'H' for hints, Enter for next question
- **Progress Tracking**: Visual progress bar and score counter
- **Detailed Results**: Review your answers with explanations after each game
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Performance Feedback**: Get personalized messages based on your score

## How to Play

1. **Start the Game**: Open `index.html` in your web browser
2. **View the Flag**: Look at the displayed state flag
3. **Select Your Answer**: Click on one of the four state options or use keyboard (1-4)
4. **Use Hints**: Click the hint button or press 'H' for additional information
5. **Continue**: Click "Next Question" or press Enter to proceed
6. **Review Results**: See your final score and detailed breakdown

## Game Controls

### Mouse Controls
- Click on answer options to select
- Click "💡 Hint" button for help
- Click "Next Question" to continue
- Click "Play Again" to restart

### Keyboard Controls
- **1-4**: Select answer options
- **H**: Show hint
- **Enter**: Next question (when available)

## Scoring System

- **1 point** per correct answer
- **Maximum score**: 10 points
- **Performance levels**:
  - 90-100%: Excellent! 🏆
  - 70-89%: Great job! 👏
  - 50-69%: Not bad! 👍
  - Below 50%: Keep studying! 📚

## Technical Features

- **Vanilla JavaScript**: No external dependencies
- **Responsive CSS**: Mobile-first design with flexbox and grid
- **SVG Flags**: High-quality scalable vector graphics
- **Local Storage Ready**: Easy to extend with score persistence
- **Accessibility**: Keyboard navigation and semantic HTML
- **Progressive Enhancement**: Works without JavaScript for basic functionality

## File Structure

```
flag-game/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # Game logic and interactivity
├── flagData.js         # State flag data and hints
└── README.md           # This file
```

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Customization

### Adding More Questions
Modify the `totalQuestions` variable in `script.js`:
```javascript
this.totalQuestions = 15; // Change from 10 to 15
```

### Adding Custom Flags
Add new entries to the `stateFlags` array in `flagData.js`:
```javascript
{
    state: "Custom State",
    flag: "path/to/flag.svg",
    hint: "Helpful hint about the flag"
}
```

### Styling Changes
Modify `styles.css` to customize:
- Colors and themes
- Layout and spacing
- Animations and transitions
- Mobile responsiveness

## Educational Value

This game helps users learn:
- **Visual Recognition**: Identify state flags by their unique designs
- **Historical Context**: Understand the symbolism behind flag elements
- **Geographic Knowledge**: Associate flags with their respective states
- **Cultural Awareness**: Learn about state symbols and heritage

## Future Enhancements

Potential features to add:
- [ ] Difficulty levels (easy, medium, hard)
- [ ] Timer mode for added challenge
- [ ] Leaderboard with local storage
- [ ] Flag design explanations
- [ ] Audio pronunciation of state names
- [ ] Multiplayer mode
- [ ] Flag drawing/design mode
- [ ] Historical flag variants

## License

This project is open source and available under the MIT License.

## Credits

- Flag images sourced from Wikimedia Commons
- Built with vanilla HTML, CSS, and JavaScript
- Designed for educational purposes
