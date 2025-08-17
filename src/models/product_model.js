const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        productId: { type: String, required: true, unique: true, index: true },
        name: { type: String, required: true, trim: true, },
        description: { type: String, default: "", trim: true, },
        price: { type: Number, required: true, min: 0, },
        imageUrl: { type: String, default: "", },
        categories: { type: [String], index: true }, // allows filtering by categories
        brand: { type: String, index: true, }, // allows filtering by brand
        // Dynamic / Arbitrary attributes (flexible key-value pairs)
        attributes: { type: Map, of: mongoose.Schema.Types.Mixed, default: {}, },
        stock: { type: Number, default: 0, min: 0, },
        averageRating: { type: Number, default: 0, min: 0, max: 5, },
    },
    { timestamps: true }
);


module.exports = mongoose.model("product", productSchema);
