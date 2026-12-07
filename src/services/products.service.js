import { createProduct, deleteProduct, getAllProducts, getProductById } from '../models/products.model.js';

export function getAllProductsService() {
  return getAllProducts();
}

export function getProductByIdService(id) {
  return getProductById(id);
}

export function createProductService(product) {
  return createProduct(product);
}

export function deleteProductService(id) {
  return deleteProduct(id);
}
