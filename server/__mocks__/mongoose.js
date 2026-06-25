// Mock Mongoose for testing
const mongoose = {
  connect: jest.fn().mockResolvedValue(true),
  connection: {
    on: jest.fn(),
    close: jest.fn().mockResolvedValue(true),
    name: 'test_db'
  },
  model: jest.fn(),
  Schema: jest.fn(),
  Types: {
    ObjectId: jest.fn()
  }
};

module.exports = mongoose;