/**
 * Product DTOs 
 */

class ProductDTO {
  constructor(product) {
    this.id = product._id?.toString();
    this.name = product.name;
    this.category = product.category;
    this.price = product.price;
    this.stock = product.stock;
    this.sold = product.sold;
    this.tags = product.tags || [];
    this.createdAt = product.createdAt;
    this.updatedAt = product.updatedAt;
  }
}

class ProductCreateDTO {
  constructor(data) {
    this.name = data.name;
    this.category = data.category;
    this.price = data.price;
    this.stock = data.stock || 10;
    this.sold = data.sold || 0;
    this.tags = data.tags || [];
  }
}

class ProductUpdateDTO {
  constructor(data) {
    this.name = data.name;
    this.category = data.category;
    this.price = data.price;
    this.stock = data.stock;
    this.sold = data.sold;
    this.tags = data.tags;
  }
}

// Helper functions
const toProductDTO = (product) => new ProductDTO(product);
const toProductDTOList = (products) => products.map(p => new ProductDTO(p));

module.exports = {
  ProductDTO,
  ProductCreateDTO,
  ProductUpdateDTO,
  toProductDTO,
  toProductDTOList
};