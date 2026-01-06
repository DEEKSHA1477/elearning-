# SkillHub - E-Learning Platform

A modern, responsive e-learning platform built with HTML, CSS, and JavaScript.

## Features

- User authentication (login/signup)
- Course catalog
- Interactive lessons
- User profiles with progress tracking
- Responsive design for all devices

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- (Optional) A local web server for development

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/DEEKSHA1477/elearning-.git
   cd elearning-
   ```

2. Open `index.html` in your browser or use a local server:
   - **Using Python 3**:
     ```bash
     python -m http.server 8000
     ```
     Then open `http://localhost:8000` in your browser.

   - **Using Node.js with http-server**:
     ```bash
     npx http-server -p 3000
     ```
     Then open `http://localhost:3000` in your browser.

## Project Structure

```
.
├── index.html          # Home page
├── login.html          # Login page
├── signup.html         # Signup page
├── profile.html        # User profile
├── my-courses.html     # User's enrolled courses
├── lesson.html         # Individual lesson page
├── style.css           # Main stylesheet
├── script.js           # Main JavaScript
├── auth.js             # Authentication logic
├── auth-guard.js       # Route protection
├── data.js             # Application data
└── header.js           # Header component
```

## Customization

### Changing Colors
Edit the CSS variables in `style.css` to customize the color scheme:

```css
:root {
    --primary-color: #4a90e2;
    --primary-light: #8ecae6;
    --success-color: #2ecc71;
    --danger-color: #e74c3c;
    --text-color: #2d3748;
    --text-light: #718096;
    --bg-color: #f8f9fa;
    --surface-color: #ffffff;
    --border-color: #e2e8f0;
    --focus-ring-color: #4a90e2;
}
```

### Adding Courses
Edit the `data.js` file to add or modify courses and lessons.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

[DEEKSHA1477](https://github.com/DEEKSHA1477)

---

Happy Learning! 🚀
