# Contributing to FocusFlow

Thank you for considering contributing to FocusFlow! This document provides guidelines and instructions for contributing to the project.

## Philosophy

Before contributing, please understand FocusFlow's core philosophy:

1. **No pressure, no guilt, no shame** - All features and messaging should be supportive
2. **Progress over perfection** - Celebrate partial wins
3. **Calm and minimal** - Avoid aggressive colors, animations, or gamification
4. **Simple and focused** - Resist feature bloat

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in Issues
2. Create a new issue with:
   - Clear, descriptive title
   - Steps to reproduce
   - Expected vs actual behavior
   - Browser/environment details
   - Screenshots if applicable

### Suggesting Features

1. Check if the feature has already been suggested
2. Ensure the feature aligns with FocusFlow's philosophy
3. Create an issue explaining:
   - The problem you're trying to solve
   - Your proposed solution
   - Why it fits FocusFlow's philosophy
   - Mockups or examples (optional)

### Code Contributions

#### Getting Started

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/focusflow.git
   cd focusflow
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

#### Development Workflow

1. Make your changes
2. Test thoroughly (see TESTING.md)
3. Build the project:
   ```bash
   npm run build
   ```
4. Ensure no TypeScript errors:
   ```bash
   npm run build
   ```
5. Ensure no linting errors:
   ```bash
   npm run lint
   ```

#### Code Style

- Use TypeScript for all new files
- Follow existing code patterns and structure
- Use functional components with hooks
- Use type imports: `import type { Type } from './types'`
- Keep components small and focused
- Add comments only for complex logic
- Use meaningful variable names

#### Component Guidelines

- Keep components in `src/components/`
- One component per file
- Export component at bottom of file
- Use TypeScript interfaces for props
- Keep components pure when possible

#### Styling Guidelines

- Use Tailwind CSS utility classes
- Follow existing color scheme (soft blues/grays)
- Ensure dark mode support for all new UI
- Test responsive design (mobile, tablet, desktop)
- Use calm transitions (0.3s ease)

#### Commit Messages

Use conventional commit format:

```
type(scope): description

Examples:
feat(habits): add drag-and-drop reordering
fix(daily-view): resolve progress bar calculation
docs(readme): update installation steps
style(components): improve button spacing
refactor(storage): simplify data structure
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Formatting, whitespace, CSS
- `refactor`: Code restructuring without behavior change
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

#### Pull Requests

1. Update your fork:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```
2. Push your changes:
   ```bash
   git push origin feature/your-feature-name
   ```
3. Create a Pull Request with:
   - Clear title and description
   - Reference related issues
   - Screenshots for UI changes
   - Testing steps
   - Checklist of completed items

#### PR Checklist

- [ ] Code follows existing style
- [ ] TypeScript builds without errors
- [ ] No ESLint warnings
- [ ] Tested manually (see TESTING.md)
- [ ] Works in Chrome, Firefox, Safari
- [ ] Responsive design works
- [ ] Dark mode works
- [ ] No console errors
- [ ] Documentation updated if needed
- [ ] Philosophy maintained (calm, supportive)

## Areas for Contribution

### High Priority
- Accessibility improvements (ARIA labels, keyboard navigation)
- Performance optimizations
- Bug fixes
- Documentation improvements
- Test coverage

### Medium Priority
- Export/import data functionality
- Better mobile experience
- Habit statistics view
- Customizable themes
- Habit templates

### Low Priority (Must Align with Philosophy)
- Cloud sync integration
- Browser notifications
- Habit reminders
- Multi-language support

### Features We Won't Add
❌ Streaks with pressure
❌ Social features or leaderboards
❌ Aggressive gamification
❌ Paid features or subscriptions
❌ Complex habit hierarchies
❌ Mandatory fields or requirements

## Code Review Process

1. Maintainers will review your PR
2. Address feedback and requested changes
3. Once approved, PR will be merged
4. Your contribution will be credited in release notes

## Questions?

- Open a GitHub Discussion
- Comment on relevant issues
- Review existing documentation

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Thank You!

Your contributions help make FocusFlow better for everyone. We appreciate your time and effort! 🌱
