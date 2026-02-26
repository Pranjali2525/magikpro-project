import mongoose, { Document, Schema } from 'mongoose';

export interface ICartItem {
    productId: mongoose.Types.ObjectId;
    quantity: number;
    price: number; 
    name: string; 
    image: string;
    slug: string; 
}

export interface ICart extends Document {
    userId: mongoose.Types.ObjectId;
    brand: string;
    items: ICartItem[];
    totalItems: number;
    subtotal: number;
    createdAt: Date;
    updatedAt: Date;
}

const CartItemSchema = new Schema<ICartItem>({
    productId: {
        type: Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        min: 1,
        default: 1
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    name: {
        type: String,
        required: true
    },
    image: {
        type: String,
        default: ''
    },
    slug: {
    type: String,
    required: true
  }
});

const CartSchema = new Schema<ICart>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true, 
            index: true
        },

        brand: {
            type: String,
            enum: ['magikpro', 'nutrinative'],
            required: true,
            index: true
        },

        items: [CartItemSchema],

        totalItems: {
            type: Number,
            default: 0
        },

        subtotal: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

// Calculate totals before saving
CartSchema.pre('save', function (next) {
    try {
        this.totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
        this.subtotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    } catch (error) {
        throw error;
    }
});

const Cart = mongoose.models.Cart || mongoose.model<ICart>('Cart', CartSchema);

export default Cart;