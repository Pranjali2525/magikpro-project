import mongoose, { Document, Schema } from 'mongoose';

export type AddressType = 'home' | 'office' | 'other';

export interface IAddress extends Document {
    userId: mongoose.Types.ObjectId;
    brand: string;
    name: string; // Recipient name
    phone: string; // Recipient phone
    addressLine1: string;
    addressLine2?: string;
    landmark?: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    type: AddressType;
    isDefault: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const AddressSchema = new Schema<IAddress>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },

        brand: {
            type: String,
            enum: ['magikpro', 'nutrinative'],
            required: true,
            index: true,
        },

        name: {
            type: String,
            required: [true, 'Recipient name is required'],
            trim: true,
            maxlength: [100, 'Name cannot exceed 100 characters'],
        },

        phone: {
            type: String,
            required: [true, 'Phone number is required'],
            match: [/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number'],
        },

        addressLine1: {
            type: String,
            required: [true, 'Address line 1 is required'],
            trim: true,
            maxlength: [200, 'Address cannot exceed 200 characters'],
        },

        addressLine2: {
            type: String,
            trim: true,
            maxlength: [200, 'Address cannot exceed 200 characters'],
        },

        landmark: {
            type: String,
            trim: true,
            maxlength: [100, 'Landmark cannot exceed 100 characters'],
        },

        city: {
            type: String,
            required: [true, 'City is required'],
            trim: true,
        },

        state: {
            type: String,
            required: [true, 'State is required'],
            trim: true,
        },

        pincode: {
            type: String,
            required: [true, 'Pincode is required'],
            match: [/^[1-9][0-9]{5}$/, 'Please enter a valid 6-digit pincode'],
        },

        country: {
            type: String,
            required: [true, 'Country is required'],
            default: 'India',
        },

        type: {
            type: String,
            enum: ['home', 'office', 'other'],
            default: 'home',
        },

        isDefault: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

// Compound index for user's addresses
AddressSchema.index({ userId: 1, brand: 1, createdAt: -1 });

// Ensure only one default address per user
AddressSchema.pre('save', async function () {
    try {
        if (this.isDefault) {
            await (this.constructor as any).updateMany(
                {
                    userId: this.userId,
                    brand: this.brand,
                    _id: { $ne: this._id }
                },
                { $set: { isDefault: false } }
            );
        }
    } catch (error) {
        throw error;
    }
});

// When updating to default, remove default from others
AddressSchema.pre('findOneAndUpdate', async function () {
    try {
        const update = this.getUpdate() as any;
        if (update && update.isDefault === true) {
            const doc = await this.model.findOne(this.getQuery());
            if (doc) {
                await this.model.updateMany(
                    {
                        userId: doc.userId,
                        brand: doc.brand,
                        _id: { $ne: doc._id }
                    },
                    { $set: { isDefault: false } }
                );
            }
        }
    } catch (error) {
        throw error;
    }
});

const Address = mongoose.models.Address || mongoose.model<IAddress>('Address', AddressSchema);

export default Address;