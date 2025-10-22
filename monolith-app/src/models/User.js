const pool = require('../config/database');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

class User {
  static async create(userData) {
    const { first_name, second_name, birthdate, biography, city, password } = userData;
    
    // Generate UUID for user
    const userId = uuidv4();
    
    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    const query = `
      INSERT INTO users (id, first_name, second_name, birthdate, biography, city, password_hash)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id
    `;
    
    const values = [userId, first_name, second_name, birthdate, biography, city, hashedPassword];
    
    try {
      const result = await pool.query(query, values);
      return result.rows[0].id;
    } catch (error) {
      throw error;
    }
  }
  
  static async findById(id) {
    const query = 'SELECT * FROM users WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }
  
  static async findByIdPublic(id) {
    const query = `
      SELECT id, first_name, second_name, birthdate, biography, city, created_at, updated_at 
      FROM users 
      WHERE id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }
  
  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = $1';
    const result = await pool.query(query, [email]);
    return result.rows[0];
  }
  
  static async findByIdWithPassword(id) {
    const query = 'SELECT * FROM users WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }
  
  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }
  
  static async search(firstName, lastName) {
    const query = `
      SELECT id, first_name, second_name, birthdate, biography, city, created_at, updated_at 
      FROM users 
      WHERE first_name ILIKE $1 AND second_name ILIKE $2
      ORDER BY first_name, second_name
    `;
    const result = await pool.query(query, [`%${firstName}%`, `%${lastName}%`]);
    return result.rows;
  }
}

module.exports = User;
