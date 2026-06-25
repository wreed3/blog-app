# Blog App Server - MongoDB Edition

## Prerequisites

- Node.js (v12 or higher)
- MongoDB (v4.0 or higher)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Update the `.env` file with your MongoDB connection string:
```
MONGODB_URI=mongodb://localhost:27017/blog_db
```

## Running MongoDB

### Option 1: Local MongoDB
```bash
# Start MongoDB service
mongod

# Or if using MongoDB as a service
brew services start mongodb-community  # macOS
sudo systemctl start mongod            # Linux
```

### Option 2: MongoDB Atlas (Cloud)
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get your connection string
4. Update `MONGODB_URI` in `.env`

## Starting the Server

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Posts
- `GET /api/posts` - Get all posts (supports search, pagination)
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

### Health Check
- `GET /api/health` - Check server status

## Database Models

### User
```javascript
{
  username: String (unique, required),
  email: String (unique, required),
  password: String (required),
  createdAt: Date,
  updatedAt: Date
}
```

### Post
```javascript
{
  title: String (required),
  content: String (required),
  excerpt: String,
  author: ObjectId (ref: User),
  authorName: String,
  image: String,
  category: String,
  tags: [String],
  published: Boolean,
  views: Number,
  createdAt: Date,
  updatedAt: Date
}
```

## Testing

```bash
npm test
```

## Migration from MySQL

This application has been migrated from MySQL to MongoDB. Key changes:

1. **Database Connection**: Now uses Mongoose ODM instead of MySQL driver
2. **Schema Definition**: Mongoose schemas replace SQL table definitions
3. **Queries**: MongoDB queries replace SQL statements
4. **IDs**: MongoDB ObjectIds replace auto-increment integers

## Security Notes

⚠️ **Important**: This is a basic implementation. For production:

1. **Password Hashing**: Install and use `bcrypt`:
```bash
npm install bcrypt
```

2. **JWT Authentication**: Install and use `jsonwebtoken`:
```bash
npm install jsonwebtoken
```

3. **Environment Variables**: Never commit `.env` files
4. **Input Validation**: Add validation middleware (e.g., `express-validator`)
5. **Rate Limiting**: Add rate limiting (e.g., `express-rate-limit`)

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify network access (for MongoDB Atlas)

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```