// api.js
const path = require('path')
const Products = require('./products')
const Orders = require('./orders')

const autoCatch = require('./lib/auto-catch')

/**
 * Handle the root route
 */
function handleRoot(req, res) {
  res.sendFile(path.join(__dirname, '/index.html'))
}

/**
 * List all products
 */
async function listProducts(req, res) {
  const { offset = 0, limit = 25, tag } = req.query
  const products = await Products.list({
    offset: Number(offset),
    limit: Number(limit),
    tag
  })
  res.json(products)
}

/**
 * Get a single product
 */
async function getProduct(req, res, next) {
  const { id } = req.params
  const product = await Products.get(id)
  if (!product) return next()
  return res.json(product)
}

/**
 * Create a product
 */
async function createProduct(req, res, next) {
  try {
    const product = await Products.create(req.body)
    res.status(201).json(product)
  } catch (err) {
    next(err)
  }
}

/**
 * Edit a product
 */
async function editProduct(req, res, next) {
  try {
    const change = req.body
    const product = await Products.edit(req.params.id, change)
    res.json(product)
  } catch (err) {
    next(err)
  }
}

/**
 * Delete a product
 */
async function deleteProduct(req, res, next) {
  try {
    await Products.destroy(req.params.id)
    res.status(204).send() // No Content
  } catch (err) {
    next(err)
  }
}

/**
 * Create an order
 */
async function createOrder(req, res, next) {
  try {
    const order = await Orders.create(req.body)
    res.status(201).json(order)
  } catch (err) {
    next(err)
  }
}

/**
 * List orders
 */
async function listOrders(req, res) {
  const { offset = 0, limit = 25, productId, status } = req.query
  const orders = await Orders.list({
    offset: Number(offset),
    limit: Number(limit),
    productId,
    status
  })
  res.json(orders)
}

/**
 * Edit an order
 */
async function editOrder(req, res, next) {
  try {
    const change = req.body
    const order = await Orders.edit(req.params.id, change)
    res.json(order)
  } catch (err) {
    next(err)
  }
}

/**
 * Delete an order
 */
async function deleteOrder(req, res, next) {
  try {
    await Orders.destroy(req.params.id)
    res.status(204).send()
  } catch (err) {
    next(err)
  }
}

module.exports = autoCatch({
  handleRoot,
  listProducts,
  getProduct,
  createProduct,
  editProduct,
  deleteProduct,
  listOrders,
  createOrder,
  editOrder,
  deleteOrder
})
