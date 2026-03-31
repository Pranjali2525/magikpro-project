import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Review from '../models/ReviewModel';
import Product from '../models/ProductModel';

function toObjectId(value: string) {
  return new mongoose.Types.ObjectId(value);
}

export const getAllReviews = async (req: Request, res: Response): Promise<any> => {
  try {
    const { brandId, page = 1, limit = 10, search = '' } = req.query;

    if (!brandId || !mongoose.Types.ObjectId.isValid(brandId as string)) {
      return res.status(400).json({ status: 'error', message: 'Invalid or missing brandId' });
    }

    const pageNumber = parseInt(page as string, 10);
    const limitNumber = parseInt(limit as string, 10);
    const skip = (pageNumber - 1) * limitNumber;

    const brandObjectId = toObjectId(brandId as string);

    const query: any = { brandId: brandObjectId };
    if (search) {
      query.$or = [
        { userName: { $regex: search, $options: 'i' } },
        { comment: { $regex: search, $options: 'i' } },
        { title: { $regex: search, $options: 'i' } }
      ];
    }

    const [reviews, totalCount] = await Promise.all([
      Review.find(query)
        .sort({ topReviewOrder: 1, createdAt: -1 })
        .skip(skip)
        .limit(limitNumber)
        .populate({ path: 'productId', select: 'name images _id' })
        .populate({ path: 'userId', select: 'name email phone' })
        .lean(),
      Review.countDocuments(query),
    ]);

    return res.status(200).json({
      status: 'success',
      data: {
        reviews,
        pagination: {
          total: totalCount,
          page: pageNumber,
          limit: limitNumber,
          totalPages: Math.ceil(totalCount / limitNumber),
        },
      },
    });
  } catch (error) {
    console.error('Get all reviews error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch reviews',
    });
  }
};

export const deleteReview = async (req: Request, res: Response): Promise<any> => {
  try {
    const { brandId } = req.query;
    const reviewId = req.params.id;

    if (!brandId || !mongoose.Types.ObjectId.isValid(brandId as string)) {
      return res.status(400).json({ status: 'error', message: 'Invalid or missing brandId' });
    }

    if (!reviewId || !mongoose.Types.ObjectId.isValid(reviewId as any)) {
      return res.status(400).json({ status: 'error', message: 'Invalid review id' });
    }

    const review = await Review.findOneAndDelete({
      _id: toObjectId(reviewId as any),
      brandId: toObjectId(brandId as string),
    });

    if (!review) {
      return res.status(404).json({ status: 'error', message: 'Review not found' });
    }

    // Recalculate product rating
    const stats = await Review.aggregate([
      { $match: { productId: review.productId, brandId: toObjectId(brandId as string) } },
      { $group: { _id: null, averageRating: { $avg: '$rating' }, reviewCount: { $sum: 1 } } }
    ]);
    const summary = {
      rating: Number(Number(stats[0]?.averageRating || 0).toFixed(1)),
      reviewCount: Number(stats[0]?.reviewCount || 0),
    };
    await Product.findByIdAndUpdate(review.productId, {
      rating: summary.rating,
      reviewCount: summary.reviewCount,
    });

    return res.status(200).json({
      status: 'success',
      message: 'Review deleted successfully',
    });
  } catch (error) {
    console.error('Delete review error:', error);
    return res.status(500).json({ status: 'error', message: 'Failed to delete review' });
  }
};

export const updateTopReviewOrder = async (req: Request, res: Response): Promise<any> => {
  try {
    const { brandId } = req.body;
    const reviewId = req.params.id;
    const { topReviewOrder } = req.body; // should be 1-10 or null

    if (!brandId || !mongoose.Types.ObjectId.isValid(brandId as string)) {
      return res.status(400).json({ status: 'error', message: 'Invalid or missing brandId in body' });
    }

    if (!reviewId || !mongoose.Types.ObjectId.isValid(reviewId as any)) {
      return res.status(400).json({ status: 'error', message: 'Invalid review id' });
    }

    const review = await Review.findOne({
      _id: toObjectId(reviewId as any),
      brandId: toObjectId(brandId as string),
    });

    if (!review) {
      return res.status(404).json({ status: 'error', message: 'Review not found' });
    }

    if (topReviewOrder !== null && topReviewOrder !== undefined) {
      if (topReviewOrder < 1 || topReviewOrder > 10) {
        return res.status(400).json({ status: 'error', message: 'Order must be between 1 and 10' });
      }

      // Check if order is already taken
      const existing = await Review.findOne({
        brandId: toObjectId(brandId as string),
        topReviewOrder,
      });

      if (existing && existing._id.toString() !== review._id.toString()) {
        // Unset previous review
        existing.topReviewOrder = undefined;
        await existing.save();
      }
    }

    review.topReviewOrder = topReviewOrder === null ? undefined : topReviewOrder;
    await review.save();

    return res.status(200).json({
      status: 'success',
      message: 'Top review order updated',
      data: review,
    });
  } catch (error) {
    console.error('Update top review order error:', error);
    return res.status(500).json({ status: 'error', message: 'Failed to update top review order' });
  }
};
