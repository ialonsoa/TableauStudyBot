# Tableau Study Bot 🎓

An interactive Python bot to help you study and master Tableau concepts through quizzes and flashcards.

## Features

✅ **Interactive Quizzes** - Test your knowledge with multiple-choice questions
✅ **Flashcard Review** - Review key concepts and definitions
✅ **Multiple Topics** - Covers all major Tableau areas
✅ **Progress Tracking** - See your overall performance
✅ **Randomized Questions** - Different order each time for better learning

## Topics Covered

1. **Getting Started & Basics**
   - Dimensions vs Measures
   - Discrete vs Continuous
   - Data types
   - Tableau interface

2. **Data Connection & Preparation**
   - Joins vs Blends
   - Unions
   - Extracts vs Live connections
   - Data preparation

3. **Visualizations**
   - Chart types and when to use them
   - Dual-axis charts
   - Tree maps, heat maps
   - Reference lines

4. **Calculations & Analytics**
   - Calculated fields
   - Table calculations
   - LOD expressions
   - Parameters

5. **Dashboards & Stories**
   - Dashboard creation
   - Actions (Filter, Highlight, URL)
   - Layout options
   - Stories

## How to Use

### Quick Start

```bash
# Navigate to the folder
cd ~/TableauStudyBot

# Run the bot
python3 tableau_study_bot.py
```

### Main Menu Options

1. **📝 Take a Quiz**
   - Choose a topic or take a random quiz
   - Get instant feedback
   - See explanations for each answer

2. **🎴 Review Flashcards**
   - Study key terms and definitions
   - Self-paced learning
   - Review specific topics or all at once

3. **📊 View Topics**
   - See all available topics
   - Check how many questions per topic

4. **📈 View Progress**
   - Track your overall performance
   - See accuracy percentage
   - Monitor improvement over time

5. **🚪 Exit**
   - Save progress and exit

## Example Session

```
🎓 TABLEAU STUDY BOT
============================================================

What would you like to do?

1. 📝 Take a Quiz
2. 🎴 Review Flashcards
3. 📊 View Topics
4. 📈 View Progress
5. 🚪 Exit

Enter your choice (1-5): 1

📚 AVAILABLE TOPICS:
------------------------------------------------------------
basics       - Getting Started & Basics        (3 questions, 6 cards)
data         - Data Connection & Preparation   (3 questions, 6 cards)
viz          - Visualizations                  (3 questions, 6 cards)
calc         - Calculations & Analytics        (3 questions, 6 cards)
dashboard    - Dashboards & Stories            (3 questions, 6 cards)

Enter topic (or 'all' for all topics, 'random' for random):
Topic: basics

🎯 Starting quiz with 3 questions!
------------------------------------------------------------

📝 Question 1/3:
What is the difference between a Dimension and a Measure in Tableau?

  1. Dimensions are numbers, Measures are text
  2. Dimensions are categorical, Measures are numerical
  3. There is no difference
  4. Dimensions are blue, Measures are green (color only)

Your answer (1-4): 2

✅ Correct!

💡 Explanation: Dimensions are categorical fields (qualitative) used to segment data, while Measures are numerical fields (quantitative) used for aggregation
```

## Study Tips

### For Beginners
1. Start with **basics** topic
2. Review flashcards before taking quizzes
3. Take quizzes multiple times
4. Read explanations carefully

### For Advanced Learners
1. Use **random** quiz mode for mixed practice
2. Take **all** topics quiz
3. Aim for 90%+ accuracy
4. Focus on weak areas

### Best Practices
- Study regularly (15-30 minutes daily)
- Review flashcards when commuting
- Take quizzes to test knowledge
- Revisit incorrect answers
- Apply concepts in Tableau Desktop/Public

## Customization

### Add Your Own Questions

Edit `tableau_study_bot.py` and add to the `self.questions` dictionary:

```python
"basics": [
    {
        "q": "Your question here?",
        "a": "Detailed explanation",
        "options": [
            "Option 1",
            "Option 2",
            "Option 3",
            "Option 4"
        ],
        "correct": 1  # Index of correct option (0-3)
    }
]
```

### Add Your Own Flashcards

Edit `tableau_study_bot.py` and add to the `self.flashcards` dictionary:

```python
"basics": [
    ("Term", "Definition"),
    ("Another Term", "Another Definition")
]
```

## Requirements

- Python 3.6 or higher
- No external dependencies (uses only standard library)

## Future Enhancements

Planned features:
- [ ] Save progress to file
- [ ] Spaced repetition algorithm
- [ ] More questions per topic
- [ ] Timed quiz mode
- [ ] Difficulty levels
- [ ] Certificate generation
- [ ] Study streak tracking

## Contributing

Want to add more questions or features?
1. Edit the Python file
2. Test your changes
3. Commit to git

## License

Free to use for personal learning

## Support

For Tableau learning resources:
- [Tableau Official Training](https://www.tableau.com/learn/training)
- [Tableau Community](https://community.tableau.com/)
- [Tableau Public Gallery](https://public.tableau.com/gallery)

---

**Happy Learning! 🚀**

*Remember: The best way to learn Tableau is by doing. Use this bot to reinforce concepts, then practice in Tableau Desktop or Public!*
