const { getDB } = require('../config/db');
const { ObjectId } = require('mongodb');

class Product {
  static getCollection() {
    return getDB().collection('products');
  }

  static async getAll() {
    return await this.getCollection().find({}).toArray();
  }

  static async getById(id) {

    return await this.getCollection().findOne({ _id: new ObjectId(id) });
  }

  static async create(productData) {
    const result = await this.getCollection().insertOne(productData);
    return result;
  }

  static async update(id, updateData) {
    const result = await this.getCollection().updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );
    return result;
  }

  static async delete(id) {
    return await this.getCollection().deleteOne({ _id: new ObjectId(id) });
  }
}

module.exports = Product;