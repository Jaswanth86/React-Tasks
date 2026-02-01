# React Internship Assignment

A comprehensive React application showcasing 5 different tasks including Todo management, Form handling, Progress tracking, Countdown timer, and Live search functionality.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Project](#running-the-project)
- [Project Structure](#project-structure)
- [Task Details](#task-details)
- [Assumptions & Design Decisions](#assumptions--design-decisions)
- [Limitations & Trade-offs](#limitations--trade-offs)

## ✨ Features

### Task 1: Enhanced Todo App
- ✅ Add, delete, and mark tasks as complete
- ✅ Priority levels (Low, Medium, High) with color coding
- ✅ Filter tasks by All, Active, or Completed
- ✅ LocalStorage persistence
- ✅ Task statistics display
- ✅ Responsive design with smooth animations

### Task 2: Form Handling & Password Toggle
- ✅ Four input fields: Name, Email, ID, Password
- ✅ Real-time inline validation
- ✅ Email format validation using regex
- ✅ Password visibility toggle
- ✅ Display submitted data
- ✅ Form clearing after submission

### Task 3: Dynamic Multi-Input Progress Bar
- ✅ Multiple progress indicators
- ✅ Main progress bar showing average
- ✅ Individual sub-bars for each input
- ✅ Add/remove indicators dynamically
- ✅ Color coding (Red < 40%, Amber 40-70%, Green > 70%)
- ✅ Range slider and number input for each indicator
- ✅ Statistics display (Min, Average, Max)

### Task 4: Advanced Countdown Timer
- ✅ Configurable initial time in seconds
- ✅ Millisecond precision display
- ✅ Start, Pause, Resume, and Reset controls
- ✅ LocalStorage persistence across page refreshes
- ✅ Progress bar visualization
- ✅ Status indicators (Running, Paused, Completed)
- ✅ Automatic completion message

### Task 5: Live Search with Highlighting
- ✅ Real-time search filtering
- ✅ Case-insensitive search
- ✅ Highlighted search matches
- ✅ Match count display
- ✅ "No matches found" message
- ✅ Multiple occurrence highlighting

## 🛠 Tech Stack

- **React** 18.3.1
- **Vite** 5.4.2 (Build tool)
- **Tailwind CSS** 3.4.1 (Styling)
- **Lucide React** 0.263.1 (Icons)
- **LocalStorage API** (Data persistence)

## 📦 Prerequisites

- **Node.js**: Version 18.x or higher
- **npm**: Version 9.x or higher (comes with Node.js)

To check your Node.js version:
```bash
node --version
```

## 🚀 Installation

1. **Clone or download the project**
   ```bash
   cd react-intern-assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## ▶️ Running the Project

### Development Mode
```bash
npm run dev
```

The application will start at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📁 Project Structure

```
react-intern-assignment/
├── src/
│   ├── components/
│   │   ├── Todo/
│   │   │   ├── TodoApp.jsx          # Main todo component
│   │   │   ├── TodoItem.jsx         # Individual task item
│   │   │   └── FilterControls.jsx   # Filter buttons
│   │   ├── Forms/
│   │   │   └── UserForm.jsx         # Form with validation
│   │   ├── Progress/
│   │   │   └── MultiProgressBar.jsx # Multi-input progress
│   │   ├── Timer/
│   │   │   └── CountdownTimer.jsx   # Countdown timer
│   │   └── Search/
│   │       └── SearchList.jsx       # Live search component
│   ├── hooks/
│   │   └── useLocalStorage.js       # Custom localStorage hook
│   ├── App.jsx                      # Main app with navigation
│   ├── main.jsx                     # Entry point
│   └── index.css                    # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 📝 Task Details

### Task 1: Todo App
**Implementation Highlights:**
- Uses `useLocalStorage` custom hook for automatic persistence
- Priority-based visual hierarchy with color-coded borders
- Three filter states managed with simple state
- Smooth animations on task addition
- Comprehensive statistics tracking

**Key Files:**
- `TodoApp.jsx` - Main component with state management
- `TodoItem.jsx` - Reusable task item component
- `FilterControls.jsx` - Filter button group

### Task 2: User Form
**Implementation Highlights:**
- Object-based state for clean form data management
- Separate errors object for validation messages
- Password visibility toggle using input type switching
- Regex email validation: `/\S+@\S+\.\S+/`
- Displays submitted data in styled card

**Key Files:**
- `UserForm.jsx` - Complete form with validation logic

### Task 3: Progress Bar
**Implementation Highlights:**
- Array-based state for multiple progress inputs
- Dynamic color calculation based on value thresholds
- Smooth transitions using CSS `transition` property
- Average calculation for main progress bar
- Add/remove functionality with limit of 10 indicators

**Key Files:**
- `MultiProgressBar.jsx` - Progress tracking system

### Task 4: Countdown Timer
**Implementation Highlights:**
- 10ms interval for millisecond precision
- LocalStorage persistence with timestamp calculation
- Prevents multiple timer instances
- Dynamic button state based on timer status
- Cleanup of intervals on unmount

**Persistence Logic:**
```javascript
// Saves: remaining time, status, and last updated timestamp
// On reload: Calculates elapsed time and resumes
```

**Key Files:**
- `CountdownTimer.jsx` - Timer with full persistence

### Task 5: Live Search
**Implementation Highlights:**
- Real-time filtering with `toLowerCase()` comparison
- Regex-based text splitting for highlighting
- Wrapped matches in `<mark>` tags
- Match count display
- Empty state handling

**Highlighting Logic:**
```javascript
const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
// Maps parts and highlights matches
```

**Key Files:**
- `SearchList.jsx` - Search with highlighting

## 🎨 Design Decisions

### 1. **Component Modularity**
- Each task is encapsulated in its own component
- Reusable sub-components (TodoItem, FilterControls)
- Custom hooks for shared logic (useLocalStorage)

### 2. **Styling Approach**
- Tailwind CSS for utility-first styling
- Custom fonts (Fraunces for headings, Work Sans for body)
- Gradient background for visual appeal
- Consistent color scheme across all tasks

### 3. **State Management**
- `useState` for simple state
- LocalStorage for persistence without external libraries
- Minimal prop drilling with component composition

### 4. **User Experience**
- Smooth animations and transitions
- Clear visual feedback for all interactions
- Responsive design for mobile devices
- Accessible button states and labels

### 5. **Code Quality**
- Meaningful variable and function names
- Consistent code formatting
- Comments for complex logic
- Clean component structure

## 🔍 Assumptions Made

1. **Browser Support:** Modern browsers with LocalStorage support
2. **Timer Precision:** 10ms interval provides sufficient precision
3. **Todo Priority:** Three-level priority system is adequate
4. **Progress Inputs:** Maximum of 10 indicators for UX balance
5. **Search Names:** Predefined list of 26 names for demonstration
6. **Form Fields:** Basic validation sufficient for demo purposes
7. **No Backend:** All data stored in browser LocalStorage

## ⚠️ Limitations & Trade-offs

### Limitations
1. **Data Persistence:**
   - LocalStorage has ~5-10MB limit
   - Data is browser-specific, not synced across devices
   - Clearing browser data removes all tasks/timer states

2. **Timer Accuracy:**
   - JavaScript timers can drift on heavy CPU load
   - 10ms interval may not be perfectly precise

3. **No Authentication:**
   - Form data is displayed but not sent to a server
   - No user accounts or data protection

4. **Search Functionality:**
   - Predefined list only, no dynamic data source
   - Simple substring matching, no fuzzy search

### Trade-offs

1. **Tailwind vs CSS Modules:**
   - **Chose:** Tailwind for rapid development
   - **Trade-off:** Larger HTML files, but faster styling

2. **LocalStorage vs State Management Library:**
   - **Chose:** LocalStorage for simplicity
   - **Trade-off:** No complex state management, but perfect for this scope

3. **Custom Hook vs Library:**
   - **Chose:** Custom `useLocalStorage` hook
   - **Trade-off:** Simpler, but less feature-rich than libraries

4. **Single Page vs Routing:**
   - **Chose:** Single page with conditional rendering
   - **Trade-off:** No URL routing, but simpler architecture

5. **Interval Precision:**
   - **Chose:** 10ms for millisecond display
   - **Trade-off:** More CPU usage, but better UX

## 🎯 Code Quality Highlights

### Modularity
- ✅ Separate components for each concern
- ✅ Reusable sub-components
- ✅ Custom hooks for shared logic
- ✅ Clean separation of UI and logic

### Readability
- ✅ Descriptive variable names (`filteredTasks`, `getProgressColor`)
- ✅ Consistent formatting and indentation
- ✅ Logical component structure
- ✅ Comments for complex operations

### Best Practices
- ✅ React hooks used correctly
- ✅ Proper cleanup of intervals and effects
- ✅ Error handling for LocalStorage operations
- ✅ Accessibility considerations (aria-labels, semantic HTML)

## 📱 Browser Compatibility

Tested and working on:
- ✅ Chrome 120+
- ✅ Firefox 120+
- ✅ Safari 17+
- ✅ Edge 120+

## 👨‍💻 Development Notes

- All tasks are accessible via navigation buttons in the header
- Mobile-responsive design with hamburger menu
- Smooth transitions between tasks
- No page reloads required


**Built with ❤️ for Vasundharaa Geo Technologies Pvt Ltd**
