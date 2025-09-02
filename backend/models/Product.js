import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true },
    offerPrice: { type: Number },
    image: { type: Array, required: true },
    category: { type: String, required: true },
    popular: { type: Boolean },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Product = mongoose.model('product', productSchema);

export default Product;
