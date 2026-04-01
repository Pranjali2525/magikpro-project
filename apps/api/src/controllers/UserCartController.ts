import { Response } from 'express';
import mongoose from 'mongoose';
import Cart from '../models/CartModel';
import Product from '../models/ProductModel';
import { ICartItem } from '../models/CartModel';
import { AuthRequest, CartItemInput, UpdateCartItemInput, CartResponse, AddToCartResponse, GetCartResponse } from '../types/cart.types';

// Helper to format cart response
const formatCart = (cart: any): CartResponse => ({
  id: cart._id.toString(),
  userId: cart.userId.toString(),
  brand: cart.brand,
  items: cart.items.map((item: ICartItem) => ({
    productId: item.productId.toString(),
    quantity: item.quantity,
    price: item.price,
    name: item.name,
    image: item.image,
    slug: item.slug
  })),
  totalItems: cart.totalItems,
  subtotal: cart.subtotal,
  createdAt: cart.createdAt.toISOString(),
  updatedAt: cart.updatedAt.toISOString()
});

// Helper to get brand ID from brand slug
async function getBrandId(brandSlug: string) {
  const Brand = mongoose.model('Brand');
  const brand = await Brand.findOne({ slug: brandSlug });
  return (brand as any)?._id;
}

// ==================== GET USER CART ====================
export const getCart = async (
  req: AuthRequest,
  res: Response<GetCartResponse>
) => {
  try {
    const userId = req.user?.id;
    const brand = (req as any).brand?.slug; 

    if (!userId || !brand) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized - User not found or brand missing'
      });
    }

    // console.log(`🔵 Getting cart for user: ${userId}, brand: ${brand}`);

    let cart = await Cart.findOne({ userId, brand });

    if (!cart) {
      // console.log(`🟡 Creating new cart for user: ${userId}, brand: ${brand}`);
      cart = await Cart.create({
        userId,
        brand, 
        items: [],
        totalItems: 0,
        subtotal: 0
      });
    }

    return res.status(200).json({
      status: 'success',
      data: {
        cart: formatCart(cart)
      }
    });

  } catch (error) {
    console.error('Get cart error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch cart'
    });
  }
};

// ==================== ADD TO CART ====================
export const addToCart = async (
  req: AuthRequest<{}, {}, CartItemInput>,
  res: Response<AddToCartResponse>
) => {
  try {
    const userId = req.user?.id;
    const brand = (req as any).brand?.slug;
    const { productId, quantity = 1 } = req.body;

    if (!userId || !brand) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized - User not found or brand missing'
      });
    }

    // console.log(`🔵 Adding to cart - User: ${userId}, Brand: ${brand}, Product: ${productId}`);

    // Validate quantity
    if (quantity < 1) {
      return res.status(400).json({
        status: 'error',
        message: 'Quantity must be at least 1'
      });
    }

    // Validate productId
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid product ID'
      });
    }

    //  Get brandId from brand slug
    const brandId = await getBrandId(brand);
    if (!brandId) {
      return res.status(400).json({
        status: 'error',
        message: 'Brand not found'
      });
    }

    //  Find product and verify it belongs to the CURRENT brand
    const product = await Product.findOne({ 
      _id: productId,
      brandId: brandId
    });

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found in this brand'
      });
    }

    // Check stock
    if (product.stock < quantity) {
      return res.status(400).json({
        status: 'error',
        message: `Only ${product.stock} items available in stock`
      });
    }

    let cart = await Cart.findOne({ userId, brand });

    if (!cart) {
      cart = new Cart({
        userId,
        brand, 
        items: []
      });
    }

    // Check if product already in cart
    const existingItemIndex = cart.items.findIndex(
      (item: ICartItem) => item.productId.toString() === productId
    );

    if (existingItemIndex > -1) {
      // Update existing item quantity
      const newQuantity = cart.items[existingItemIndex].quantity + quantity;
      
      // Check stock again for total quantity
      if (product.stock < newQuantity) {
        return res.status(400).json({
          status: 'error',
          message: `Cannot add ${quantity} more. Only ${product.stock - cart.items[existingItemIndex].quantity} left`
        });
      }

      cart.items[existingItemIndex].quantity = newQuantity;
    } else {
      // Add new item
      cart.items.push({
        productId: product._id,
        quantity,
        price: product.price,
        name: product.name,
        image: product.images?.[0] || '',
        slug: product.slug
      });
    }

    // Save cart
    await cart.save();

    return res.status(200).json({
      status: 'success',
      message: 'Product added to cart successfully',
      data: {
        cart: formatCart(cart)
      }
    });

  } catch (error) {
    console.error('Add to cart error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to add product to cart'
    });
  }
};

// ==================== UPDATE CART ITEM QUANTITY ====================
export const updateCartItem = async (
  req: AuthRequest<{ productId: string }, {}, UpdateCartItemInput>,
  res: Response<AddToCartResponse>
) => {
  try {
    const userId = req.user?.id;
    const brand = (req as any).brand?.slug;
    const { productId } = req.params;
    const { quantity } = req.body;

    if (!userId || !brand) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized - User not found or brand missing'
      });
    }

    // Validate quantity
    if (quantity < 1) {
      return res.status(400).json({
        status: 'error',
        message: 'Quantity must be at least 1'
      });
    }

    const cart = await Cart.findOne({ userId, brand });

    if (!cart) {
      return res.status(404).json({
        status: 'error',
        message: 'Cart not found'
      });
    }

    const itemIndex = cart.items.findIndex(
      (item: ICartItem) => item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        status: 'error',
        message: 'Item not found in cart'
      });
    }

    // Check stock
    const product = await Product.findById(productId);
    if (product && product.stock < quantity) {
      return res.status(400).json({
        status: 'error',
        message: `Only ${product.stock} items available in stock`
      });
    }

    // Update quantity
    cart.items[itemIndex].quantity = quantity;
    await cart.save();

    return res.status(200).json({
      status: 'success',
      message: 'Cart updated successfully',
      data: {
        cart: formatCart(cart)
      }
    });

  } catch (error) {
    console.error('Update cart item error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to update cart'
    });
  }
};

// ==================== REMOVE ITEM FROM CART ====================
export const removeFromCart = async (
  req: AuthRequest<{ productId: string }>,
  res: Response<AddToCartResponse>
) => {
  try {
    const userId = req.user?.id;
    const brand = (req as any).brand?.slug;
    const { productId } = req.params;

    if (!userId || !brand) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized - User not found or brand missing'
      });
    }

    const cart = await Cart.findOne({ userId, brand });

    if (!cart) {
      return res.status(404).json({
        status: 'error',
        message: 'Cart not found'
      });
    }

    // Remove item
    cart.items = cart.items.filter(
      (item: ICartItem) => item.productId.toString() !== productId
    );

    await cart.save();

    return res.status(200).json({
      status: 'success',
      message: 'Item removed from cart',
      data: {
        cart: formatCart(cart)
      }
    });

  } catch (error) {
    console.error('Remove from cart error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to remove item from cart'
    });
  }
};

// ==================== CLEAR CART ====================
export const clearCart = async (
  req: AuthRequest,
  res: Response<AddToCartResponse>
) => {
  try {
    const userId = req.user?.id;
    const brand = (req as any).brand?.slug;

    if (!userId || !brand) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized - User not found or brand missing'
      });
    }

    const cart = await Cart.findOneAndUpdate(
      { userId, brand },
      { $set: { items: [] } },
      { new: true }
    );

    if (!cart) {
      // Create empty cart if doesn't exist
      const newCart = await Cart.create({
        userId,
        brand,
        items: []
      });
      
      return res.status(200).json({
        status: 'success',
        message: 'Cart cleared',
        data: {
          cart: formatCart(newCart)
        }
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Cart cleared',
      data: {
        cart: formatCart(cart)
      }
    });

  } catch (error) {
    console.error('Clear cart error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to clear cart'
    });
  }
};