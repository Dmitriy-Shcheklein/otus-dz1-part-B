const pool = require('../config/database');

class User {
  static async findById(userId) {
    const query = `
      SELECT 
        id,
        first_name,
        second_name,
        birthdate,
        biography,
        city,
        created_at
      FROM users 
      WHERE id = $1
    `;
    
    const values = [userId];
    
    try {
      const result = await pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async findByEmail(email) {
    const query = `
      SELECT 
        id,
        first_name,
        second_name,
        birthdate,
        biography,
        city,
        password_hash,
        created_at
      FROM users 
      WHERE email = $1
    `;
    
    const values = [email];
    
    try {
      const result = await pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async create(userData) {
    const { first_name, second_name, birthdate, biography, city, password_hash } = userData;
    
    const query = `
      INSERT INTO users (first_name, second_name, birthdate, biography, city, password_hash)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, first_name, second_name, birthdate, biography, city, created_at
    `;
    
    const values = [first_name, second_name, birthdate, biography, city, password_hash];
    
    try {
      const result = await pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async update(userId, userData) {
    const { first_name, second_name, birthdate, biography, city } = userData;
    
    const query = `
      UPDATE users 
      SET first_name = $1, second_name = $2, birthdate = $3, biography = $4, city = $5
      WHERE id = $6
      RETURNING id, first_name, second_name, birthdate, biography, city, updated_at
    `;
    
    const values = [first_name, second_name, birthdate, biography, city, userId];
    
    try {
      const result = await pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async delete(userId) {
    const query = `
      DELETE FROM users 
      WHERE id = $1
      RETURNING id
    `;
    
    const values = [userId];
    
    try {
      const result = await pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }
}

module.exports = User;
