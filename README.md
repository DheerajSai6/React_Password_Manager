
# React Password Manager

A simple password manager built with React and Vite. This app allows you to securely store and manage your passwords locally in your browser.

## Features
- Add, view, and manage passwords for different sites
- Show/hide password functionality in both input and table views
- Responsive and modern UI
- Local storage used for password persistence
- No backend or database required

## Why Local Storage?
Passwords are sensitive information. For demonstration and privacy purposes, this app stores passwords only in your browser's local storage. This means:
- **Passwords never leave your device**
- **No external database or server is used**
- **You have full control over your data**

> **Note:** Local storage is not recommended for production password management. For real-world applications, use secure, encrypted storage solutions and never store passwords in plain text.

## How to Use
1. Clone this repository:
	```sh
	git clone https://github.com/DheerajSai6/React_Password_Manager.git
	```
2. Install dependencies:
	```sh
	npm install
	```
3. Start the development server:
	```sh
	npm run dev
	```
4. Open your browser and go to `http://localhost:5173` (or the port shown in your terminal).

## Technologies Used
- React
- Vite
- Local Storage API
- Hugeicons React (for icons)

## Disclaimer
This project is for educational and demonstration purposes only. Do not use it to store real passwords or sensitive information.

## Author
- [Dheeraj Sai](https://github.com/DheerajSai6)
