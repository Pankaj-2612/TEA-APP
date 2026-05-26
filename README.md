# ☕ TEA-APP

## 🚀 Overview

TEA-APP is a fully responsive **full-stack creator support platform** inspired by applications like **Buy Me a Coffee** and **Patreon**.

The platform allows creators to receive support and payments from their followers through personalized profile pages. Users can sign in using social authentication providers, create their own profile, and receive payments along with supporter messages.

The application is built using **Next.js** and includes:

- Social Authentication
- Dynamic Username Pages
- Razorpay Payment Integration
- MongoDB Database
- Persistent User Data
- Responsive UI
- Animated Icons using Lordicon

The project is deployed on:

- **Frontend:** Vercel
- **Database:** MongoDB Atlas

---

# ✨ Features

## 🔐 Social Authentication

Users can log in using multiple OAuth providers:

- Google ✅
- GitHub ✅
- Apple ⚠️
- Facebook ⚠️
- Twitter ⚠️
- LinkedIn ⚠️

> Note: Only Google and GitHub authentication are fully functional because other providers require business verification and production credentials.

---

# 👤 User Profile System

After login, users can:

- Create a custom profile
- Choose a username
- Manage their creator page
- Receive support from followers

Each creator gets a personalized dynamic route:

```bash
/[username]
```

---

# 💳 Razorpay Payment Integration

The application includes Razorpay payment integration in **Test Mode**.

Supporters can:

- Enter payment amount
- Add a support message
- Complete payments using Razorpay test environment

> Real payments are disabled because Razorpay live keys require business verification.

---

# 📊 Supporter Dashboard

Creators can view:

- Supporter Name
- Payment Amount
- Support Message

All data is stored securely in MongoDB Atlas.

---

# 💾 Persistent Database Storage

The application uses **MongoDB Atlas** to store:

- User Profiles
- Authentication IDs
- Payment Data
- Support Messages

Data remains محفوظ even after logout or browser refresh.

---

# 🔄 Username Logic

Users may change usernames multiple times.

The database stores the unique OAuth provider ID instead of usernames, ensuring:

- Payments remain linked to the same user
- User data is never lost
- Username changes do not affect stored payment history

---

# 📱 Fully Responsive Design

The application is optimized for:

- Mobile Devices
- Tablets
- Laptops
- Desktop Screens

---

# 🎨 Modern UI & Animations

The project uses:

- Lordicon animated icons
- Smooth UI interactions
- Responsive layouts
- Modern card-based design

---

# 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| Next.js | Frontend + Backend Framework |
| React | UI Library |
| MongoDB Atlas | Cloud Database |
| NextAuth.js | Authentication |
| Razorpay | Payment Gateway |
| Tailwind/CSS | Styling |
| Lordicon | Animated Icons |
| Vercel | Deployment |

---

# 📂 Project Structure

```bash
TEA-APP/
│
├── actions/
│   └── useractions.js
│
├── app/
│   ├── [username]/
│   │   └── page.js
│   │
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.js
│   │   │
│   │   └── payment/
│   │       └── route.js
│   │
│   ├── learnmore/
│   │   └── page.js
│   │
│   ├── login/
│   │   └── page.js
│   │
│   ├── profile/
│   │   └── page.js
│   │
│   ├── globals.css
│   ├── layout.js
│   └── page.js
│
├── components/
│   ├── Footer.js
│   ├── Navbar.js
│   └── SessionWrapper.js
│
├── models/
│   ├── Payments.js
│   └── Users.js
│
├── public/
│   ├── coin.gif
│   ├── cover.jpg
│   ├── file.svg
│   ├── globe.svg
│   ├── group.gif
│   ├── man.gif
│   └── window.svg
│
├── .gitignore
├── README.md
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── package-lock.json
├── package.json
└── postcss.config.mjs
```

---

# 📖 Folder Description

| Folder/File | Description |
|-------------|-------------|
| `actions/` | Server actions and user-related functions |
| `useractions.js` | User database and action logic |
| `app/` | Main Next.js App Router structure |
| `[username]/page.js` | Dynamic creator support page |
| `api/auth/[...nextauth]/route.js` | Authentication API routes |
| `api/payment/route.js` | Razorpay payment API |
| `learnmore/page.js` | Learn More page |
| `login/page.js` | Login page |
| `profile/page.js` | User profile setup page |
| `components/` | Reusable UI components |
| `models/` | MongoDB database models |
| `Payments.js` | Payment schema |
| `Users.js` | User schema |
| `public/` | Public assets and animations |

---

# ⚙️ Installation

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/Pankaj-2612/TEA-APP.git
```

## 2️⃣ Navigate to Project Folder

```bash
cd TEA-APP
```

## 3️⃣ Install Dependencies

```bash
npm install
```

## 4️⃣ Start Development Server

```bash
npm run dev
```

The application runs on:

```bash
http://localhost:3000
```

---

# 🌐 Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXTAUTH_URL=http://localhost:3000

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

GITHUB_ID=your_github_id
GITHUB_SECRET=your_github_secret

MONGODB_URI=your_mongodb_connection_string

RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

---

# 🔐 Authentication Flow

## Step 1
User visits the homepage.

## Step 2
User logs in using:
- Google
- GitHub

## Step 3
User creates a profile and username.

## Step 4
User is redirected to:

```bash
/[username]
```

## Step 5
Followers can support the creator through Razorpay.

---

# 💳 Payment Flow

1. Supporter enters amount
2. Adds optional support message
3. Razorpay checkout opens
4. Payment data gets stored in MongoDB

---

# 📊 Database Models

## Users Collection

Stores:
- OAuth User ID
- Username
- Profile Data
- Authentication Provider

## Payments Collection

Stores:
- Supporter Name
- Payment Amount
- Message
- Creator ID

---

# 🎯 Key Concepts Used

This project demonstrates:

- Full Stack Development
- Next.js App Router
- Dynamic Routing
- OAuth Authentication
- Razorpay Integration
- MongoDB Integration
- REST APIs
- Database Relationships
- Responsive UI Design
- Cloud Deployment

---

# 📱 Responsive Design

The UI is fully responsive across all devices.

### Supported Devices

- 📱 Mobile
- 📲 Tablet
- 💻 Laptop
- 🖥️ Desktop

---

# 🚀 Deployment

## Frontend Deployment
Deployed using:

- Vercel

## Backend/API
Handled directly through:

- Next.js API Routes

## Database
Hosted on:

- MongoDB Atlas

---

# 🔮 Future Improvements

Potential future enhancements:

- ✅ Live Razorpay Payments
- 🔒 Secure Payment Verification
- 🌙 Dark Mode
- 📊 Creator Analytics
- 💬 Real-time Notifications
- 🏆 Membership Tiers
- 📧 Email Notifications
- 🖼️ Profile Customization

---

# 🤝 Contributing

Contributions are welcome!

## Steps to Contribute

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Commit changes
5. Push the branch
6. Open a Pull Request

---

# 👨‍💻 Author

## Pankaj Swami

- GitHub: [Pankaj-2612](https://github.com/Pankaj-2612)

Feel free to connect and share feedback.

---

# 📜 License

This project is created for learning and educational purposes.

---

# ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub.

---

# 🎉 Happy Coding!
