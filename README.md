# Portfolio Website - React + TypeScript + Express

A modern, interactive portfolio website built with React, TypeScript, and Express.js backend.

## 🚀 Features

- **Modern Tech Stack**: React 18 + TypeScript + Express.js
- **Interactive Animations**: Framer Motion for smooth animations and transitions
- **Responsive Design**: Fully responsive across all devices
- **Type-Safe**: Full TypeScript implementation
- **Backend API**: Express server with contact form handling
- **Modern Build Tools**: Vite for fast development and optimized builds

## 📁 Project Structure

```
Portfolio/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── data/          # Portfolio data
│   │   ├── types/         # TypeScript types
│   │   └── ...
│   └── package.json
├── server/                 # Express backend
│   ├── src/
│   │   ├── routes/        # API routes
│   │   └── index.ts       # Server entry point
│   └── package.json
└── package.json           # Root package.json
```

## 🛠️ Installation

1. **Install all dependencies:**
   ```bash
   npm run install:all
   ```

   Or install separately:
   ```bash
   # Root dependencies
   npm install
   
   # Client dependencies
   cd client && npm install
   
   # Server dependencies
   cd server && npm install
   ```

## 🚀 Development

### Run both client and server:
```bash
npm run dev
```

### Run separately:

**Frontend (Client):**
```bash
npm run dev:client
# or
cd client && npm run dev
```
Frontend runs on: http://localhost:3000

**Backend (Server):**
```bash
npm run dev:server
# or
cd server && npm run dev
```
Backend runs on: http://localhost:5000

## 📦 Build

### Build for production:
```bash
npm run build
```

This builds the React app for production to the `client/dist` folder.

### Start production server:
```bash
npm start
```

## 🔧 Configuration

### Backend Environment Variables

Create a `.env` file in the `server/` directory:

```env
PORT=5000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

**Note:** For Gmail, you'll need to use an [App Password](https://support.google.com/accounts/answer/185833) instead of your regular password.

## 🎨 Customization

### Update Portfolio Data

Edit `client/src/data/portfolioData.ts` to update:
- Experience
- Education
- Skills
- Projects
- About text
- Stats

### Styling

- Global styles: `client/src/index.css`
- Component styles: Each component has its own CSS file in `client/src/components/`

### Colors

Edit CSS variables in `client/src/index.css`:
```css
:root {
    --primary-color: #0077b5;
    --secondary-color: #00a0dc;
    /* ... */
}
```

## 📱 Components

- **Navbar**: Fixed navigation with smooth scrolling
- **Hero**: Animated hero section with social links
- **About**: About section with animated stats
- **Experience**: Timeline view of work experience
- **Skills**: Animated skill bars and technology tags
- **Projects**: Project cards with hover effects
- **Education**: Education cards with icons
- **Contact**: Contact form with backend integration
- **Footer**: Footer with social links

## 🎭 Animations

The portfolio uses [Framer Motion](https://www.framer.com/motion/) for:
- Page scroll animations
- Hover effects
- Smooth transitions
- Stagger animations
- Interactive elements

## 🔌 API Endpoints

### POST `/api/contact`
Submit contact form

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Hello",
  "message": "Your message here"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Thank you! Your message has been sent successfully."
}
```

## 🛠️ Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- Framer Motion
- React Icons
- Axios

### Backend
- Express.js
- TypeScript
- Nodemailer
- CORS

## 📝 License

MIT License - feel free to use this for your own portfolio!

## 👤 Author

**Chaitanya Tanneeru**
- LinkedIn: [linkedin.com/in/ct459](https://www.linkedin.com/in/ct459/)
- Email: chaitanyatanneeru459@gmail.com

---

Built with ❤️ using React, TypeScript, and Express
