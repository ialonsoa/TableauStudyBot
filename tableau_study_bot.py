#!/usr/bin/env python3
"""
Tableau Study Bot - Interactive Learning Assistant
Help you master Tableau concepts through quizzes and flashcards
"""

import random
import json
import os
from datetime import datetime

class TableauStudyBot:
    def __init__(self):
        self.score = 0
        self.total_questions = 0
        self.topics = {
            "basics": "Getting Started & Basics",
            "data": "Data Connection & Preparation",
            "viz": "Visualizations",
            "calc": "Calculations & Analytics",
            "dashboard": "Dashboards & Stories"
        }

        # Quiz questions database
        self.questions = {
            "basics": [
                {
                    "q": "What is the difference between a Dimension and a Measure in Tableau?",
                    "a": "Dimensions are categorical fields (qualitative) used to segment data, while Measures are numerical fields (quantitative) used for aggregation",
                    "options": [
                        "Dimensions are numbers, Measures are text",
                        "Dimensions are categorical, Measures are numerical",
                        "There is no difference",
                        "Dimensions are blue, Measures are green (color only)"
                    ],
                    "correct": 1
                },
                {
                    "q": "What does 'Discrete' vs 'Continuous' refer to in Tableau?",
                    "a": "Discrete fields create separate headers/bins (blue), while Continuous fields create a continuous axis (green)",
                    "options": [
                        "Discrete is blue, Continuous is green (just color)",
                        "Discrete creates headers/bins, Continuous creates axes",
                        "Discrete is for numbers, Continuous is for text",
                        "They mean the same thing"
                    ],
                    "correct": 1
                },
                {
                    "q": "What are the three main data types in Tableau?",
                    "a": "String (text), Number, Date/DateTime, Boolean, Geographic",
                    "options": [
                        "Integer, Float, String",
                        "Text, Number, Date",
                        "String, Number, Date/DateTime, Boolean, Geographic",
                        "Dimension, Measure, Calculated"
                    ],
                    "correct": 2
                }
            ],
            "data": [
                {
                    "q": "What is the difference between a JOIN and a BLEND in Tableau?",
                    "a": "JOIN combines data at row level before analysis, BLEND combines at aggregate level during analysis from different data sources",
                    "options": [
                        "No difference, both combine data",
                        "JOIN is for same source, BLEND is for different sources",
                        "JOIN at row level, BLEND at aggregate level",
                        "BLEND is faster than JOIN"
                    ],
                    "correct": 2
                },
                {
                    "q": "What is a UNION in Tableau?",
                    "a": "UNION appends rows from tables with similar structure vertically",
                    "options": [
                        "Combines columns horizontally",
                        "Appends rows vertically",
                        "Merges data sources",
                        "Filters data"
                    ],
                    "correct": 1
                },
                {
                    "q": "What are the main JOIN types in Tableau?",
                    "a": "Inner, Left, Right, Full Outer",
                    "options": [
                        "Inner, Outer, Cross",
                        "Left, Right, Middle",
                        "Inner, Left, Right, Full Outer",
                        "Simple, Complex, Advanced"
                    ],
                    "correct": 2
                }
            ],
            "viz": [
                {
                    "q": "When should you use a BAR CHART vs a LINE CHART?",
                    "a": "Bar charts for comparing categories, Line charts for trends over time",
                    "options": [
                        "Bar for time, Line for categories",
                        "Bar for categories, Line for trends over time",
                        "They're interchangeable",
                        "Bar for numbers, Line for text"
                    ],
                    "correct": 1
                },
                {
                    "q": "What is a DUAL-AXIS chart?",
                    "a": "A chart with two independent axes to compare measures with different scales",
                    "options": [
                        "Two separate charts side by side",
                        "A chart with two independent axes for different measures",
                        "A chart with two dimensions",
                        "A scatter plot"
                    ],
                    "correct": 1
                },
                {
                    "q": "What is a TREE MAP best used for?",
                    "a": "Showing hierarchical data and proportions using nested rectangles",
                    "options": [
                        "Showing trends over time",
                        "Showing geographic data",
                        "Showing hierarchical proportions",
                        "Showing correlations"
                    ],
                    "correct": 2
                }
            ],
            "calc": [
                {
                    "q": "What is a CALCULATED FIELD in Tableau?",
                    "a": "A new field created using a formula based on existing fields",
                    "options": [
                        "A field from your data source",
                        "A new field created with a formula",
                        "A filtered field",
                        "An aggregated measure"
                    ],
                    "correct": 1
                },
                {
                    "q": "What does LOD stand for in Tableau?",
                    "a": "Level of Detail - expressions that compute at different levels of granularity",
                    "options": [
                        "Level of Difficulty",
                        "Level of Detail",
                        "List of Dimensions",
                        "Limit of Data"
                    ],
                    "correct": 1
                },
                {
                    "q": "What are the three types of LOD expressions?",
                    "a": "FIXED, INCLUDE, EXCLUDE",
                    "options": [
                        "HIGH, MEDIUM, LOW",
                        "FIXED, INCLUDE, EXCLUDE",
                        "ADD, REMOVE, MODIFY",
                        "SUM, AVG, COUNT"
                    ],
                    "correct": 1
                }
            ],
            "dashboard": [
                {
                    "q": "What is the purpose of a DASHBOARD in Tableau?",
                    "a": "To combine multiple visualizations into a single interactive view",
                    "options": [
                        "To store data",
                        "To combine multiple views into one interactive display",
                        "To create calculations",
                        "To connect to data"
                    ],
                    "correct": 1
                },
                {
                    "q": "What is a STORY in Tableau?",
                    "a": "A sequence of visualizations that work together to convey information",
                    "options": [
                        "A dashboard with text",
                        "A sequence of visualizations for narrative",
                        "A data source",
                        "A calculated field"
                    ],
                    "correct": 1
                },
                {
                    "q": "What is an ACTION in Tableau dashboards?",
                    "a": "Interactive behavior linking visualizations (Filter, Highlight, URL, etc.)",
                    "options": [
                        "A button to refresh data",
                        "Interactive links between visualizations",
                        "A calculation",
                        "A formatting option"
                    ],
                    "correct": 1
                }
            ]
        }

        # Flashcards
        self.flashcards = {
            "basics": [
                ("Dimension", "Categorical field that segments/slices data (e.g., Product Name, Region)"),
                ("Measure", "Numerical field that can be aggregated (e.g., Sales, Profit)"),
                ("Discrete", "Individual separate values, creates headers (Blue pills)"),
                ("Continuous", "Unbroken range of values, creates axes (Green pills)"),
                ("Pill", "The visual representation of a field in the view (blue or green)"),
                ("Shelf", "Area where you drop pills (Rows, Columns, Marks, Filters, Pages)")
            ],
            "data": [
                ("Data Source", "Connection to your data (Excel, SQL, etc.)"),
                ("Extract", "Snapshot of data saved locally for faster performance"),
                ("Live Connection", "Direct connection to data source, always current"),
                ("Join", "Combines tables from same data source at row level"),
                ("Blend", "Combines data from different sources at aggregate level"),
                ("Union", "Appends rows from similar tables vertically")
            ],
            "viz": [
                ("Bar Chart", "Compare values across categories"),
                ("Line Chart", "Show trends over time"),
                ("Scatter Plot", "Show correlation between two measures"),
                ("Heat Map", "Show intensity using color"),
                ("Tree Map", "Show hierarchical data with nested rectangles"),
                ("Reference Line", "Add statistical reference (average, median) to view")
            ],
            "calc": [
                ("Calculated Field", "New field created using formula"),
                ("Aggregation", "Summary function (SUM, AVG, COUNT, MIN, MAX)"),
                ("Table Calculation", "Compute on data already in view"),
                ("LOD Expression", "Compute at specific level of detail"),
                ("FIXED LOD", "Compute at specific dimension level, ignoring view"),
                ("Parameter", "Dynamic value that users can change")
            ],
            "dashboard": [
                ("Dashboard", "Collection of multiple views in single layout"),
                ("Container", "Layout object to organize dashboard elements"),
                ("Filter Action", "Click to filter other views"),
                ("Highlight Action", "Click to highlight related marks"),
                ("Tiled Layout", "Objects snap to grid"),
                ("Floating Layout", "Objects can overlap and position freely")
            ]
        }

    def display_menu(self):
        """Display main menu"""
        print("\n" + "="*60)
        print("🎓 TABLEAU STUDY BOT")
        print("="*60)
        print("\nWhat would you like to do?")
        print("\n1. 📝 Take a Quiz")
        print("2. 🎴 Review Flashcards")
        print("3. 📊 View Topics")
        print("4. 📈 View Progress")
        print("5. 🚪 Exit")
        print("\n" + "="*60)

    def display_topics(self):
        """Display available topics"""
        print("\n📚 AVAILABLE TOPICS:")
        print("-" * 60)
        for key, topic in self.topics.items():
            q_count = len(self.questions.get(key, []))
            f_count = len(self.flashcards.get(key, []))
            print(f"{key:12} - {topic:30} ({q_count} questions, {f_count} cards)")
        print("-" * 60)

    def take_quiz(self):
        """Interactive quiz mode"""
        self.display_topics()

        print("\nEnter topic (or 'all' for all topics, 'random' for random):")
        topic = input("Topic: ").strip().lower()

        # Get questions based on selection
        if topic == 'all':
            questions = []
            for q_list in self.questions.values():
                questions.extend(q_list)
        elif topic == 'random':
            all_questions = []
            for q_list in self.questions.values():
                all_questions.extend(q_list)
            questions = random.sample(all_questions, min(5, len(all_questions)))
        elif topic in self.questions:
            questions = self.questions[topic].copy()
        else:
            print("❌ Invalid topic!")
            return

        if not questions:
            print("❌ No questions available for this topic!")
            return

        random.shuffle(questions)

        print(f"\n🎯 Starting quiz with {len(questions)} questions!")
        print("-" * 60)

        correct = 0
        for i, q in enumerate(questions, 1):
            print(f"\n📝 Question {i}/{len(questions)}:")
            print(q['q'])
            print()

            for idx, option in enumerate(q['options']):
                print(f"  {idx + 1}. {option}")

            while True:
                try:
                    answer = input("\nYour answer (1-4): ").strip()
                    answer_idx = int(answer) - 1

                    if 0 <= answer_idx < len(q['options']):
                        break
                    else:
                        print("Please enter a number between 1 and 4")
                except ValueError:
                    print("Please enter a valid number")

            if answer_idx == q['correct']:
                print("✅ Correct!")
                correct += 1
            else:
                print(f"❌ Incorrect. The correct answer is: {q['options'][q['correct']]}")

            print(f"\n💡 Explanation: {q['a']}")
            input("\nPress Enter to continue...")

        # Update stats
        self.score += correct
        self.total_questions += len(questions)

        # Show results
        percentage = (correct / len(questions)) * 100
        print("\n" + "="*60)
        print("📊 QUIZ RESULTS")
        print("="*60)
        print(f"Score: {correct}/{len(questions)} ({percentage:.1f}%)")

        if percentage >= 90:
            print("🌟 Excellent! You're mastering Tableau!")
        elif percentage >= 70:
            print("👍 Good job! Keep studying!")
        elif percentage >= 50:
            print("📚 Not bad, but review the material again")
        else:
            print("💪 Keep practicing! Review the concepts and try again")

        print("="*60)

    def review_flashcards(self):
        """Flashcard review mode"""
        self.display_topics()

        print("\nEnter topic (or 'all' for all topics):")
        topic = input("Topic: ").strip().lower()

        # Get flashcards based on selection
        if topic == 'all':
            cards = []
            for card_list in self.flashcards.values():
                cards.extend(card_list)
        elif topic in self.flashcards:
            cards = self.flashcards[topic].copy()
        else:
            print("❌ Invalid topic!")
            return

        if not cards:
            print("❌ No flashcards available for this topic!")
            return

        random.shuffle(cards)

        print(f"\n🎴 Reviewing {len(cards)} flashcards")
        print("Press Enter to reveal answer, 'q' to quit")
        print("-" * 60)

        for i, (term, definition) in enumerate(cards, 1):
            print(f"\n📇 Card {i}/{len(cards)}")
            print(f"\n🔑 TERM: {term}")

            response = input("\nPress Enter to see definition (or 'q' to quit): ").strip().lower()
            if response == 'q':
                break

            print(f"\n📖 DEFINITION: {definition}")
            print("-" * 60)

        print("\n✅ Flashcard review complete!")

    def view_progress(self):
        """Display user progress"""
        print("\n" + "="*60)
        print("📈 YOUR PROGRESS")
        print("="*60)

        if self.total_questions == 0:
            print("\nNo quizzes taken yet. Start learning!")
        else:
            percentage = (self.score / self.total_questions) * 100
            print(f"\nTotal Questions Answered: {self.total_questions}")
            print(f"Total Correct: {self.score}")
            print(f"Overall Accuracy: {percentage:.1f}%")

            print("\n📊 Performance:")
            print("█" * int(percentage / 2) + "░" * (50 - int(percentage / 2)))

        print("\n" + "="*60)

    def run(self):
        """Main bot loop"""
        print("\n👋 Welcome to Tableau Study Bot!")
        print("Let's help you master Tableau!\n")

        while True:
            self.display_menu()

            choice = input("\nEnter your choice (1-5): ").strip()

            if choice == '1':
                self.take_quiz()
            elif choice == '2':
                self.review_flashcards()
            elif choice == '3':
                self.display_topics()
            elif choice == '4':
                self.view_progress()
            elif choice == '5':
                print("\n👋 Thanks for studying! Keep learning Tableau!")
                print("Remember: Practice makes perfect! 🚀\n")
                break
            else:
                print("\n❌ Invalid choice. Please enter 1-5.")

def main():
    """Entry point"""
    bot = TableauStudyBot()
    bot.run()

if __name__ == "__main__":
    main()
