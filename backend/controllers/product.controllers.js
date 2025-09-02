import { v2 as cloudinary } from 'cloudinary';
import Product from '../models/Product.js';
import { error, fail, success } from '../utils/jsend.js';

const addProduct = async (req, res) => {
  try {
    const productData = JSON.parse(req.body.productData);
    const image = req.files || [];

    // Uploade images to cloudinary or use a default image
    let imageUrl = await Promise.all(
      image.map(async (item) => {
        let result = await cloudinary.uploader.upload(item.path, {
          resource_type: 'image',
        });
        return result.secure_url;
      })
    );

    console.log(productData);
    const product = await Product.create({ ...productData, image: imageUrl });
    res.json(success(res, product, 'Product added successfully.', 201));
  } catch (e) {
    res.json(error(res, e.message));
  }
};

const listProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(success(res, products));
  } catch (e) {
    res.json(error(res, e.message));
  }
};

const singleProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const product = await Product.findById(productId);
    if (!product)
      return res.json(fail(res, { product: 'Product not found' }, 404));

    return res.json(success(res, product));
  } catch (e) {
    res.json(error(res, e.message));
  }
};

const changeStock = async (req, res) => {
  try {
    const { productId, instock } = req.body;
    await Product.findByIdAndUpdate(productId, { instock });
    res.json(success(res, null, 'Stock updated successfully.'));
  } catch (e) {
    res.json(error(res, e.message));
  }
};

export { addProduct, listProducts, singleProduct, changeStock };
