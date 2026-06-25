const mongoose = require('mongoose');
const { User, Post } = require('../models');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/blog_db';

const sampleUsers = [
  {
    username: 'johndoe',
    email: 'john@example.com',
    password: 'password123' // In production, this should be hashed
  },
  {
    username: 'janedoe',
    email: 'jane@example.com',
    password: 'password123'
  }
];

const samplePosts = [
  {
    title: 'Getting Started with MongoDB',
    content: 'MongoDB is a popular NoSQL database that stores data in flexible, JSON-like documents. This means fields can vary from document to document and data structure can be changed over time. The document model maps to the objects in your application code, making data easy to work with.',
    category: 'Technology',
    tags: ['mongodb', 'database', 'nosql'],
    published: true
  },
  {
    title: 'Building Modern Web Applications',
    content: 'Modern web applications require a robust backend and an intuitive frontend. Using technologies like React for the frontend and Node.js with Express for the backend provides a powerful combination for building scalable applications.',
    category: 'Web Development',
    tags: ['react', 'nodejs', 'web-development'],
    published: true
  },
  {
    title: 'Understanding RESTful APIs',
    content: 'REST (Representational State Transfer) is an architectural style for designing networked applications. RESTful APIs use HTTP requests to perform CRUD operations (Create, Read, Update, Delete) on resources.',
    category: 'API',
    tags: ['rest', 'api', 'backend'],
    published: true
  }
];

async function seed() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Post.deleteMany({});
    console.log('Cleared existing data');

    // Create users
    const createdUsers = await User.insertMany(sampleUsers);
    console.log(`Created ${createdUsers.length} users`);

    // Create posts with user references
    const postsWithAuthors = samplePosts.map((post, index) => ({
      ...post,
      author: createdUsers[index % createdUsers.length]._id,
      authorName: createdUsers[index % createdUsers.length].username
    }));

    const createdPosts = await Post.insertMany(postsWithAuthors);
    console.log(`Created ${createdPosts.length} posts`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nSample Users:');
    createdUsers.forEach(user => {
      console.log(`  - ${user.username} (${user.email})`);
    });

    console.log('\nSample Posts:');
    createdPosts.forEach(post => {
      console.log(`  - ${post.title}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();