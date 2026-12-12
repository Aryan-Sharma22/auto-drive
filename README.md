# AutoDrive – Car Showroom Website

AutoDrive is a car showroom website where users can explore different cars, view their specifications, add cars to favourites, and use features like login, signup, cart, car rental, purchase and test drive.

This project was initially made using HTML, CSS and JavaScript. I have converted it into a React application using Vite as part of my Front End Engineering-II coursework.

## Technologies Used

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- React Router
- Context API
- Local Storage

## Project Structure

```text
AutoDrive-React/
│
├── public/
│   └── images/             # Car and website images
│
├── src/
│   ├── components/         # Navbar, Footer, CarCard, etc.
│   ├── context/            # Authentication, Cart, Theme and Favorites
│   ├── data/               # Car details and image paths
│   ├── hooks/              # Custom React hooks
│   ├── pages/              # Different website pages
│   ├── styles/             # CSS files
│   ├── utils/              # Helper functions and validation
│   ├── App.jsx              # Routes and page navigation
│   └── main.jsx             # Main entry point
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── VIVA_NOTES.md
```

## Main Features

- Home page with featured cars.
- Car collection with different vehicle options.
- Individual details for each car.
- User registration and login.
- User profile management.
- Add and remove favourite cars.
- Shopping cart and demo checkout.
- Car rental and purchase forms.
- Test drive booking form.
- Dark and light themes.
- Responsive layout for different screen sizes.

## React Concepts Used

The following concepts were used while developing the project:

| Concept | Where I Used It |
|---|---|
| useState | Managing form inputs, loading states, filters and other changing data. |
| useContext | Sharing authentication, cart, favourites and theme data between components. |
| useEffect | Updating page titles, applying themes and handling side effects. |
| Promise | Handling login and signup operations with success and error responses. |
| Images using Arrays | Storing car information in `carsData.js` and displaying cars using `.map()`. |
| Local Storage | Saving user data, theme preferences, cart and favourite information in the browser. |

### Other React Features

- React Router for navigation between pages.
- Custom hooks such as `useLocalStorage` and `useDebounce`.
- React.lazy and Suspense for loading pages when required.
- Reusable components to avoid writing the same code repeatedly.
- Protected routes for pages that require login.

## Login and Signup

The website includes a basic registration and login system.

1. Users can create an account through the signup page.
2. The form checks the entered information before registration.
3. Existing email addresses cannot be registered again.
4. Users can log in using their registered email and password.
5. Incorrect login details display an error message.
6. After successful login, users can access protected pages such as Profile and Favorites.
7. Users can log out from their account.

Promises are used in the authentication context to handle the login and signup process. The forms use `async/await` with `try/catch/finally` for handling the results.

## Car Information

Car information is maintained in a single file:

`src/data/carsData.js`

Each car has its own name, brand, image, price, specifications and description.

The same data is used to display car cards and individual vehicle detail pages. This makes it easier to add or update vehicles without creating separate pages for every car.

## Running the Project

Make sure Node.js is installed on your computer.

Open the project folder in VS Code and run these commands in the terminal:

**1. Install dependencies**

```bash
npm install
```

**2. Start the development server**

```bash
npm run dev
```

**3. Build the project**

```bash
npm run build
```

**4. Run tests**

```bash
npm test
```

After starting the development server, open the local address displayed in the terminal.

## Testing

The project includes basic tests using Vitest and React Testing Library.

The tests can be executed using:

```bash
npm test
```

## Limitations

This project is made for learning and college evaluation purposes.

- Login and signup use browser storage instead of a backend.
- User passwords are stored in plain text, so this authentication system is not secure for real-world use.
- Checkout is only a demonstration; no actual payment is processed.
- Rental, purchase and test drive forms do not connect to a real booking system.

A real commercial application would require a backend, secure authentication, a database and payment integration.

---

**Project:** AutoDrive – Luxury Performance Car Showroom  
**Course:** Front End Engineering-II  
**Technology:** React + Vite
