#!/bin/bash

# Script to create GitHub repository and push code

echo "🏠 House Task Tracker - GitHub Setup"
echo "===================================="
echo ""

# Check if gh CLI is installed
if command -v gh &> /dev/null; then
    echo "✅ GitHub CLI detected"
    echo "Creating repository..."
    
    gh repo create tradefortendies/house-tasks \
        --description "House task tracker with Kanban board - Next.js 14 + TypeScript + Tailwind CSS" \
        --public \
        --source=. \
        --push
    
    echo "✅ Repository created and code pushed!"
    exit 0
fi

# If gh CLI not available, provide manual instructions
echo "❌ GitHub CLI (gh) not found"
echo ""
echo "Please follow these manual steps:"
echo ""
echo "1. Go to: https://github.com/new"
echo "2. Repository name: house-tasks"
echo "3. Description: House task tracker with Kanban board"
echo "4. Make it public (or private)"
echo "5. Do NOT initialize with README"
echo "6. Click 'Create repository'"
echo ""
echo "Then run these commands:"
echo ""
echo "  git remote add origin https://github.com/tradefortendies/house-tasks.git"
echo "  git branch -M main"
echo "  git push -u origin main"
echo ""
echo "Or with a Personal Access Token:"
echo ""
echo "  git remote add origin https://YOUR_TOKEN@github.com/tradefortendies/house-tasks.git"
echo "  git branch -M main"
echo "  git push -u origin main"
echo ""
