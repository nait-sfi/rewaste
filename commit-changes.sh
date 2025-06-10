#!/bin/bash

# Initialize the repository if it doesn't already exist
if [ ! -d .git ]; then
  git init
  echo "Git repository initialized"
fi

# Add all files for the initial commit
git add .
git commit -m "Initial commit: Base project structure"

# Commit the Tailwind configuration
git add tailwind.config.js
git commit -m "feat: Configure Tailwind CSS with custom colors and scale"

# Commit the CSS updates
git add src/index.css
git commit -m "feat: Update CSS with proper Tailwind directives"

# Commit the font additions to HTML
git add index.html
git commit -m "feat: Add Poppins font from Google Fonts"

# Commit the SkipCard component
git add src/components/SkipCard.jsx
git commit -m "feat: Create reusable SkipCard component"

# Commit the SelectionSummary component
git add src/components/SelectionSummary.jsx
git commit -m "feat: Create reusable SelectionSummary component"

# Commit the refactored SkipSizeSelector
git add src/components/SkipSizeSelector.jsx
git commit -m "refactor: Break down SkipSizeSelector into smaller components"

# Commit the App.jsx changes
git add src/App.jsx
git commit -m "feat: Integrate SkipSizeSelector component into App"

# Commit the README
git add README.md
git commit -m "docs: Add comprehensive README documentation"

# Commit the fixes to the codebase
git add src/components/SkipSizeSelector.jsx
git commit -m "fix: Add skipData as dependency in useEffect hook"

git add src/components/SkipCard.jsx
git commit -m "fix: Add missing export statement to SkipCard component"

echo "All changes have been committed!"
echo ""
echo "To push these changes to GitHub, you need to:"
echo "1. Create a new repository on GitHub"
echo "2. Run the following commands:"
echo "   git remote add origin https://github.com/yourusername/rewaste.git"
echo "   git push -u origin main"
echo ""
echo "Replace 'yourusername' with your actual GitHub username and 'rewaste' with your repository name."
