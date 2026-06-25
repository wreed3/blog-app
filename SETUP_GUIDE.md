# Environment Setup Guide

## Setting Up Your .env File (DO NOT COMMIT THIS FILE!)

### Step 1: Create Your Local .env File

In the `server` directory, create a `.env` file:

```bash
cd server
touch .env
```

### Step 2: Choose Your MongoDB Setup

You have two options:

---

## Option A: Local MongoDB (Recommended for Development)

### Install MongoDB Locally

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community@6.0
brew services start mongodb-community@6.0
```

**Ubuntu/Debian:**
```bash
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod
```

**Windows:**
Download from: https://www.mongodb.com/try/download/community

### Configure .env for Local MongoDB

Open `server/.env` and add:

```env
MONGODB_URI=mongodb://localhost:27017/blog_db
PORT=5000
NODE_ENV=development
```

### Verify MongoDB is Running

```bash
# Check if MongoDB is running
mongosh

# You should see MongoDB shell connect successfully
# Type 'exit' to quit
```

---

## Option B: MongoDB Atlas (Cloud - Free Tier Available)

### Step 1: Create MongoDB Atlas Account

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a new cluster (choose the FREE tier)
4. Wait for cluster to be created (2-5 minutes)

### Step 2: Configure Database Access

1. In Atlas dashboard, go to **Database Access**
2. Click **Add New Database User**
3. Choose **Password** authentication
4. Create username and password (save these!)
5. Set privileges to **Read and write to any database**
6. Click **Add User**

### Step 3: Configure Network Access

1. Go to **Network Access**
2. Click **Add IP Address**
3. For development, click **Allow Access from Anywhere** (0.0.0.0/0)
   - ⚠️ In production, restrict this to your server's IP
4. Click **Confirm**

### Step 4: Get Your Connection String

1. Go to **Database** → **Connect**
2. Choose **Connect your application**
3. Copy the connection string
4. It looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 5: Configure .env for MongoDB Atlas

Open `server/.env` and add:

```env
MONGODB_URI=mongodb+srv://your_username:your_password@cluster0.xxxxx.mongodb.net/blog_db?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

**Replace:**
- `your_username` with your database username
- `your_password` with your database password
- `cluster0.xxxxx` with your actual cluster address
- `blog_db` with your database name

---

## Security Best Practices

### 1. Verify .gitignore

Make sure `server/.gitignore` includes:
```
.env
.env.*
```

### 2. Check Git Status

Before committing, always verify:
```bash
git status

# .env should NOT appear in the list
# If it does, add it to .gitignore immediately
```

### 3. If You Accidentally Committed .env

```bash
# Remove from git history
git rm --cached .env

# Add to .gitignore
echo ".env" >> .gitignore

# Commit the changes
git add .gitignore
git commit -m "Remove .env from git tracking"

# Rotate your credentials!
# Change your MongoDB password immediately
```

### 4. Share Configuration Safely

**Never share your actual .env file!**

Instead, share `.env.example`:
```bash
# Team members can copy this
cp .env.example .env

# Then fill in their own values
```

---

## Testing Your Setup

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. Test MongoDB Connection

```bash
npm start
```

You should see:
```
MongoDB connected successfully
Database: blog_db
Server running on port 5000
```

### 3. Seed Sample Data (Optional)

```bash
npm run seed
```

This creates sample users and posts.

---

## Troubleshooting

### "MongoServerError: Authentication failed"

**Problem:** Wrong username or password

**Solution:**
1. Double-check credentials in MongoDB Atlas
2. Make sure you're using the database user (not your Atlas account)
3. Verify no special characters are URL-encoded in the connection string
   - Example: `p@ssword` should be `p%40ssword`

### "MongooseServerSelectionError: connect ECONNREFUSED"

**Problem:** MongoDB is not running locally

**Solution:**
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Check status
mongosh
```

### "MongooseServerSelectionError: Could not connect to any servers"

**Problem:** IP not whitelisted in MongoDB Atlas

**Solution:**
1. Go to Network Access in Atlas
2. Add your current IP or use 0.0.0.0/0 for development

### Connection String Issues

**Problem:** Special characters in password causing issues

**Solution:**
Encode special characters:
- `@` becomes `%40`
- `:` becomes `%3A`
- `/` becomes `%2F`
- `?` becomes `%3F`
- `#` becomes `%23`

Or generate a new password without special characters.

---

## Environment Variables for Different Environments

### Development (.env)
```env
MONGODB_URI=mongodb://localhost:27017/blog_db
NODE_ENV=development
PORT=5000
```

### Testing (.env.test)
```env
MONGODB_URI=mongodb://localhost:27017/blog_db_test
NODE_ENV=test
PORT=5001
```

### Production (Set on your hosting platform)
```env
MONGODB_URI=mongodb+srv://prod_user:secure_password@cluster.mongodb.net/blog_db_prod
NODE_ENV=production
PORT=5000
JWT_SECRET=your_very_secure_random_string_here
```

---

## Deployment Considerations

When deploying to platforms like Heroku, Vercel, or Railway:

1. **Don't include .env in your repository**
2. **Set environment variables in the platform's dashboard:**
   - Heroku: Settings → Config Vars
   - Vercel: Project Settings → Environment Variables
   - Railway: Variables tab

3. **Use different databases for production:**
   - Create a separate MongoDB Atlas cluster for production
   - Use stronger passwords
   - Restrict IP access

---

## Quick Reference

### Start Development Server
```bash
cd server
npm run dev
```

### Check Environment Variables are Loaded
Add this temporarily to `server/app.js`:
```javascript
console.log('MongoDB URI:', process.env.MONGODB_URI ? 'Loaded ✓' : 'Missing ✗');
```

### Update .env Without Restarting
If using `nodemon`, it will auto-restart when you save `.env`

---

## Need Help?

1. Check MongoDB connection string format
2. Verify MongoDB is running (local) or IP is whitelisted (Atlas)
3. Ensure `.env` file is in the `server` directory
4. Check for typos in environment variable names
5. Restart the server after changing `.env`

Remember: **NEVER commit your .env file to GitHub!**