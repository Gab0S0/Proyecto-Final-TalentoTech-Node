import { addDoc, collection, deleteDoc, doc, getDoc, getDocs } from 'firebase/firestore';
import { db } from '../data/data.js';

function getProductsCollection() {
  if (!db.app.options.projectId || !db.app.options.apiKey) {
    throw new Error('Falta la configuración de Firebase');
  }

  return collection(db, 'products');
}

export async function getAllProducts() {
  const snapshot = await getDocs(getProductsCollection());
  return snapshot.docs.map((product) => ({ ...product.data(), id: product.id }));
}

export async function getProductById(id) {
  const product = await getDoc(doc(getProductsCollection(), id));
  return product.exists() ? { ...product.data(), id: product.id } : null;
}

export async function createProduct(product) {
  const productRef = await addDoc(getProductsCollection(), product);
  return { ...product, id: productRef.id };
}

export async function deleteProduct(id) {
  const productRef = doc(getProductsCollection(), id);
  const product = await getDoc(productRef);
  if (!product.exists()) {
    return null;
  }

  await deleteDoc(productRef);
  return productRef.id;
}
