# Apex Haven Realty 🏡

A production-ready luxury real estate application showcasing high-end properties with a modern tech stack.

## ✨ Features
- **Property Listings**: Browse featured luxury villas, penthouses, apartments and commercial spaces
- **Developer Profiles**: Explore top real estate developers and their flagship projects
- **Contact & Inquiry**: Submit inquiries and VIP registration forms
- **Responsive Design**: Semantic HTML5 with modern CSS3 styling
- **API-First**: RESTful backend with comprehensive filtering and search
- **Security First**: Helmet protection, CORS, rate limiting, request validation
- **No External DB Setup**: Uses in-memory MongoDB for seamless local development

## 🛠 Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js (v24+) + Express 5
- **Database**: MongoDB + Mongoose (with in-memory server for dev)
- **Security**: Helmet, CORS, rate limiting, input validation, environment variables
- **Images**: Direct Unsplash URLs
- **Dev Tools**: Nodemon for auto-reload

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ (download from [nodejs.org](https://nodejs.org))
- No MongoDB installation needed! (uses in-memory server for development)

### Setup
```bash
# 1. Clone and navigate
cd apex-haven-realty

# 2. Install dependencies
npm install

# 3. Create environment file (auto-configured for in-memory MongoDB)
Copy-Item .env.example .env

# 4. Seed the database with sample data
npm run seed

# 5. Start development server
npm run dev

# 6. Open in browser
# http://localhost:5000
```

The app runs on **http://localhost:5000** with auto-reload on file changes.

## 📡 API Endpoints

### Properties
```
GET /api/properties
GET /api/properties?featured=true
GET /api/properties?type=Villa&minPrice=1000000&maxPrice=5000000&location=Dubai
GET /api/properties/:id
```

### Developers
```
GET /api/developers
GET /api/developers/:id
```

### Contact & Registration
```
POST /api/contact
POST /api/vip-register
```

### Health Check
```
GET /api/health
```

## 📁 Project Structure
```
apex-haven-realty/
├── controllers/        # Route handlers
├── models/            # Mongoose schemas
├── routes/            # API route definitions
├── public/            # Frontend (HTML, CSS, JS)
├── seed.js            # Database seeding script
├── server.js          # Express app setup
├── package.json       # Dependencies & scripts
└── .env              # Environment variables
```

## 🧪 Available Scripts
```bash
npm run dev          # Start dev server with auto-reload
npm start            # Start production server
npm run seed         # Populate database with sample data
```

## 🔧 Development Notes

### Database
- **Development**: Uses MongoDB Memory Server (automatically spins up an in-memory instance)
- **Production**: Replace with a managed MongoDB service (Atlas, AWS, Azure, etc.)

### How it works
1. When `npm run dev` starts, the app detects local MongoDB URI in `.env`
2. If it can't connect, MongoDB Memory Server automatically starts
3. Seed script populates with sample properties and developers
4. All data is in-memory; resets when server restarts (perfect for development)

## 🚢 Production Deployment

Before deploying to production:

1. **Database**: Use a managed MongoDB service
   ```env
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/apex_haven_realty
   ```

2. **Environment**: Set production mode
   ```env
   NODE_ENV=production
   CLIENT_ORIGIN=https://yourdomain.com
   ```

3. **Security Checklist**:
   - ✅ Enable HTTPS
   - ✅ Set strict CORS origin
   - ✅ Use authentication for admin endpoints
   - ✅ Add transactional email for inquiries
   - ✅ Enable MongoDB authentication & backups
   - ✅ Deploy behind reverse proxy/load balancer
   - ✅ Add rate limiting (already included)

4. **Hosting Options**:
   - Heroku, Railway, Render (for Node.js)
   - Vercel (frontend only, with API routes)
   - AWS, Azure, DigitalOcean (VPS)

## 📧 Contact Handling
- Contact forms are validated server-side
- Integrate with email service (SendGrid, Mailgun, etc.) for notifications
- VIP registrations stored in database for CRM integration

## 📝 License
MIT
