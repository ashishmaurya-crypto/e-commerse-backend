const product = require('./../models/product_model');

const getProductList = async (req, res, next) => {
  try {
    console.log('runn')
    const {
      search,         // keyword for full-text search
      categories,     // comma-separated list of categories
      id,
      brands,         // comma-separated list of brands
      price_min,      // minimum price
      price_max,      // maximum price
      page = 1,       // page number
      pageSize = 10,  // items per page
      sort_by = 'name',   // field to sort by
      sort_order = 'asc'  // asc or desc
    } = req.query;

    const query = {};

    // Full-text search
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Categories filter
    if (categories) {
      const categoryArray = categories.split(',').map(c => c.trim());
      query.categories = { $in: categoryArray };
    }

    //id filter
    if(id){
        const ids = id
        query._id = ids;
    }

    // Brands filter
    if (brands) {
      const brandArray = brands.split(',').map(b => b.trim());
      query.brand = { $in: brandArray };
    }

    // Price range filter
    if (price_min || price_max) {
      query.price = {};
      if (price_min) query.price.$gte = Number(price_min);
      if (price_max) query.price.$lte = Number(price_max);
    }

    // Pagination
    const limit = Number(pageSize);
    const skip = (Number(page) - 1) * limit;

    // Sorting
    const sortOrder = sort_order.toLowerCase() === 'desc' ? -1 : 1;
    const sortObj = {};
    sortObj[sort_by] = sortOrder;

    // Execute query
    const [productsList, totalCount] = await Promise.all([
      product.find(query).sort(sortObj).skip(skip).limit(limit).exec(),
      product.countDocuments(query)
    ]);

    // console.log(productsList)

    res.status(200).json({
      data: productsList,
      totalCount,
      page: Number(page),
      pageSize: limit,
      totalPages: Math.ceil(totalCount / limit)
    });

  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).send('Error fetching products');
  }
};




module.exports = { getProductList };