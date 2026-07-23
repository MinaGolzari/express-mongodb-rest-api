const { getDB } = require('../config/db');

class Product {
  static getCollection() {
    return getDB().collection('products');
  }

  static async getAll() {
    return await this.getCollection().find({}).toArray();
  }

  static async getById(id) {
    const { ObjectId } = require('mongodb');
    return await this.getCollection().findOne({ _id: new ObjectId(id) });
  }

  static async create(productData) {
    const now = new Date();
    const doc = {
      ...productData,
      createdAt: now,
      updatedAt: now
    };

    const result = await this.getCollection().insertOne(doc);
    return result;
  }

  static async update(id, updateData) {
    const { ObjectId } = require('mongodb');
    const now = new Date();

    const result = await this.getCollection().updateOne(
      { _id: new ObjectId(id) },
      { 
        $set: { 
          ...updateData,
          updatedAt: now 
        } 
      }
    );
    return result;
  }

  static async delete(id) {
    const { ObjectId } = require('mongodb');
    return await this.getCollection().deleteOne({ _id: new ObjectId(id) });
  }
}

module.exports = Product;