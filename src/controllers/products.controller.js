import {
  createProductService,
  deleteProductService,
  getAllProductsService,
  getProductByIdService,
} from '../services/products.service.js';

export async function getAllProducts(_req, res) {
  try {
    const products = await getAllProductsService();
    return res.json(products);
  } catch {
    return res.status(500).json({ message: 'Error al obtener los productos' });
  }
}

export async function getProductById(req, res) {
  const { id } = req.params;
  if (!id || id.includes('/')) {
    return res.status(400).json({ message: 'Se requiere un ID de producto válido' });
  }

  try {
    const product = await getProductByIdService(id);
    if (product === null) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    return res.json(product);
  } catch {
    return res.status(500).json({ message: 'Error al obtener el producto' });
  }
}

export async function createProduct(req, res) {
  const product = req.body;
  if (!product || typeof product !== 'object' || Array.isArray(product) || Object.keys(product).length === 0) {
    return res.status(400).json({ message: 'El producto es necesario' });
  }

  try {
    const createdProduct = await createProductService(product);
    return res.status(200).json({ message: 'Producto creado correctamente', product: createdProduct });
  } catch {
    return res.status(500).json({ message: 'Error al crear el producto' });
  }
}

export async function deleteProduct(req, res) {
  const { id } = req.params;
  if (!id || id.includes('/')) {
    return res.status(400).json({ message: 'Se requiere un ID de producto válido' });
  }

  try {
    const deletedId = await deleteProductService(id);
    if (deletedId === null) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    return res.status(200).json({ message: 'Producto eliminado correctamente', id: deletedId });
  } catch {
    return res.status(500).json({ message: 'Error al eliminar el producto' });
  }
}
