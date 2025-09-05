# React Contact Form with Vitest Tests
## About the Project
This project includes a basic contact form component (IletisimFormu.jsx). Users can fill in the name, surname, email, and message fields and submit the form. The most important feature of the project is that it dynamically displays error messages based on user interaction and shows the entered data on the screen.

The project handles form management with the useState hook and tests that the application is working correctly using Vitest and React Testing Library. This is a modern approach that increases the reliability of the software development process and helps detect potential errors at an early stage.
## Key Features
* State and Form Management:
    * Form data (form) and error messages (errors) are managed with the useState hook.
    * Each input field in the form is updated in real-time based on user input.
* Dynamic Form Validation:
    * Custom validation rules are defined for the form fields (errorHandling function).
    * Checks are performed for a minimum character length for the name (5), a valid email format, and for required fields.
    * In case of invalid input, error messages are displayed under the relevant input.
* Conditional Rendering:
    * When the form is successfully submitted, the entered data is displayed in a separate component (Goruntule.jsx).
* Component-Based Structure: The project has a modular structure, with a main component (App.jsx), a form component (IletisimFormu.jsx), and a data display component (Goruntule.jsx).
* Test Management: Vitest and React Testing Library
    * The most important part of this project is that its functionality is tested with Vitest. The tests work by simulating the application's expected behaviors and checking the component's output.
    * Error Message Detection:
        * The IletisimFormu.test.jsx file tests that an error message is rendered when the user enters a name with fewer than 5 characters.
        * It is verified that three error messages are rendered when the required fields are left blank.
    * Simulating User Interactions:
        * The userEvent library is used to simulate user actions, such as typing text into form fields and clicking a button.
    * Form Submission Validation:
        * It is tested that no error messages are rendered when the form is submitted with valid data.
        * It is verified that all entered data is displayed correctly on the screen when the form submission is successful.
* Test Command:
    * Tests are run with the test command defined in the project's package.json file. To run a single file, use the command npm run test -- src/components/IletisimFormu.test.jsx --run.
## Project Structure
src/:
* App.jsx: The main component of the application.
* components/:
    * IletisimFormu.jsx: The main component containing the contact form.
    * Goruntule.jsx: The component that displays the form data on the screen.
    * IletisimFormu.test.jsx: The test file written using Vitest and React Testing Library.
## NHow to Run
To run this project on your local machine, you need to have Node.js and npm installed.
1. Install Required Packages:
```
Bash
npm install
```
2. Start the Application:
```
Bash
npm run dev
```
3. Run the Tests:
```
Bash
npm run test -- src/components/IletisimFormu.test.jsx --run
```
4.View in Browser: After running the command, your project will typically open automatically at http://localhost:5173/.
## Learning Outcomes
By exploring or working on this project, you can gain experience in the following areas:
* You will learn how to manage form state and validation errors using the useState hook. The IletisimFormu component uses separate state variables for the form data and for error messages.
* You will learn to implement client-side form validation to ensure data integrity. The project contains an errorHandling function that checks for required fields, minimum name length, and valid email format using a regular expression.
* You will gain experience with conditional rendering. The project demonstrates how to conditionally display error messages based on state and how to render a separate component (Goruntule) only after a form is successfully submitted without errors.
* You will learn to build a modular application by separating UI concerns into distinct components. The IletisimFormu component handles the input and logic, while the Goruntule component is responsible for displaying the submitted data.
* You will learn how to write unit and integration tests for React components using vitest and @testing-library/react. The provided tests demonstrate how to test component rendering, user interactions, and form validation logic.