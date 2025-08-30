# School Canteen Website Project

A comprehensive web application for managing a school canteen, featuring dedicated dashboards for administrators, agents, and users. The project emphasizes modern UI/UX principles for an intuitive and efficient experience.

## Features

- **Admin Dashboard**: Manage users, monitor system activities, export user data ([`exportUsersPDF`](script.js)), and view analytics.
- **Agent Dashboard**: Oversee restaurant operations, manage menus, handle orders, and track reservations.
- **User Interface**: Browse menus, make reservations, view order history, receive notifications, and manage personal profiles.

## Technologies Used

- **Frontend**: HTML, CSS ([styles.css](styles.css)), JavaScript ([script.js](script.js))
- **Tooling**: ESLint, Stylelint, VSCode settings, GitHub Actions for linting ([.github/workflows/linters.yml](.github/workflows/linters.yml))
- **PDF Export**: Integrated with jsPDF for exporting user lists ([`exportUsersPDF`](script.js))

## Getting Started

1. **Clone the repository**
   ```sh
   git clone https://github.com/shiminyiblaise/school_canteen_website_project.git
   cd school_canteen_website_project
   ```

2. **Open `index.html` in your browser**  
   The app is fully client-side and requires no backend setup.

3. **Development**
   - Edit styles in [styles.css](styles.css)
   - Update scripts in [script.js](script.js)
   - Customize pages in [index.html](index.html)

## Project Structure

```
├── index.html
├── styles.css
├── script.js
├── package.json
├── LICENSE
├── .github/
│   └── workflows/
│       └── linters.yml
├── .vscode/
│   └── settings.json
...
```

## License

This project is licensed under the [MIT License](LICENSE).

## Contributing

Contributions are welcome! Please open issues or submit pull requests via [GitHub](https://github.com/shiminyiblaise/school_canteen_website_project).

## Contact

For questions or support, please open an issue on [GitHub](https://github.com/shiminyiblaise/school_canteen_website_project/issues).
