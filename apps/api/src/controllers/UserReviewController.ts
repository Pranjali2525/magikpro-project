import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Product from '../models/ProductModel';
import Review from '../models/ReviewModel';
import User from '../models/UsersModel';

interface ReviewRequest extends Request {
  brand?: {
    id: string;
    slug: string;
    name: string;
  };
  user?: {
    id: string;
    role: string;
    brand: string;
  };
}

const invalidBrandResponse = {
  status: 'error',
  message: 'Invalid brand context',
};

function toObjectId(value: string) {
  return new mongoose.Types.ObjectId(value);
}

function mapReview(review: any) {
  return {
    id: review._id,
    userId: review.userId,
    userName: review.userName,
    rating: review.rating,
    title: review.title,
    comment: review.comment,
    createdAt: review.createdAt,
    updatedAt: review.updatedAt,
  };
}

async function recalculateProductSummary(
  brandId: mongoose.Types.ObjectId,
  productId: mongoose.Types.ObjectId
) {
  const [stats] = await Review.aggregate([
    {
      $match: {
        brandId,
        productId,
      },
    },
    {
      $group: {
        _id: null,
        averageRating: { $avg: '$rating' },
        reviewCount: { $sum: 1 },
      },
    },
  ]);

  const summary = {
    rating: Number(Number(stats?.averageRating || 0).toFixed(1)),
    reviewCount: Number(stats?.reviewCount || 0),
  };

  await Product.findByIdAndUpdate(productId, {
    rating: summary.rating,
    reviewCount: summary.reviewCount,
  });

  return summary;
}

export const getProductReviews = async (req: ReviewRequest, res: Response) => {
  try {
    const brandId = req.brand?.id;
    const productId = String(req.params.productId || '');

    if (!brandId || !mongoose.Types.ObjectId.isValid(brandId)) {
      return res.status(400).json(invalidBrandResponse);
    }

    if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid product id',
      });
    }

    const brandObjectId = toObjectId(brandId);
    const product = await Product.findOne({
      _id: productId,
      brandId: brandObjectId,
    }).select('_id rating reviewCount');

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found',
      });
    }

    const reviews = await Review.find({
      brandId: brandObjectId,
      productId: product._id,
    })
      .sort({ createdAt: -1 })
      .select('userName rating title comment createdAt updatedAt')
      .lean();

    return res.status(200).json({
      status: 'success',
      data: {
        summary: {
          rating: Number(product.rating || 0),
          reviewCount: Number(product.reviewCount || 0),
        },
        reviews: reviews.map(mapReview),
      },
    });
  } catch (error) {
    console.error('Get product reviews error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch product reviews',
    });
  }
};

export const createOrUpdateProductReview = async (req: ReviewRequest, res: Response) => {
  try {
    const brandId = req.brand?.id;
    const userId = req.user?.id;
    const productId = String(req.params.productId || '');
    const rating = Number(req.body?.rating);
    const title = (req.body?.title || '').toString().trim();
    const comment = (req.body?.comment || '').toString().trim();

    if (!brandId || !mongoose.Types.ObjectId.isValid(brandId)) {
      return res.status(400).json(invalidBrandResponse);
    }

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized user',
      });
    }

    if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid product id',
      });
    }

    if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({
        status: 'error',
        message: 'Rating must be between 1 and 5',
      });
    }

    if (!comment || comment.length < 5) {
      return res.status(400).json({
        status: 'error',
        message: 'Comment must be at least 5 characters long',
      });
    }

    const brandObjectId = toObjectId(brandId);
    const userObjectId = toObjectId(userId);

    const product = await Product.findOne({
      _id: productId,
      brandId: brandObjectId,
    }).select('_id');

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found',
      });
    }

    const user = await User.findById(userObjectId).select('name');
    const userName = user?.name?.trim() || 'Verified Customer';

    const existingReview = await Review.findOne({
      brandId: brandObjectId,
      productId: product._id,
      userId: userObjectId,
    });

    let review;
    let actionMessage;

    if (existingReview) {
      existingReview.rating = rating;
      existingReview.title = title || undefined;
      existingReview.comment = comment;
      existingReview.userName = userName;
      review = await existingReview.save();
      actionMessage = 'Review updated successfully';
    } else {
      review = await Review.create({
        brandId: brandObjectId,
        productId: product._id,
        userId: userObjectId,
        userName,
        rating,
        title: title || undefined,
        comment,
      });
      actionMessage = 'Review submitted successfully';
    }

    const summary = await recalculateProductSummary(brandObjectId, toObjectId(String(product._id)));

    return res.status(200).json({
      status: 'success',
      message: actionMessage,
      data: {
        summary,
        review: mapReview(review),
      },
    });
  } catch (error) {
    console.error('Submit review error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to submit review',
    });
  }
};

export const getTopReviews = async (req: ReviewRequest, res: Response): Promise<any> => {
  try {
    const brandId = req.brand?.id;

    if (!brandId || !mongoose.Types.ObjectId.isValid(brandId)) {
      return res.status(400).json(invalidBrandResponse);
    }

    const reviews = await Review.find({
      brandId: toObjectId(brandId),
      topReviewOrder: { $ne: null },
    })
      .sort({ topReviewOrder: 1 })
      .select('userName rating title comment topReviewOrder createdAt')
      .lean();

    // Map manually or use mapReview if you want
    const formattedReviews = reviews.map(r => ({
      id: r._id,
      name: r.userName,
      rating: r.rating,
      title: r.title,
      content: r.comment,
      order: r.topReviewOrder,
      date: r.createdAt
    }));

    return res.status(200).json({
      status: 'success',
      data: formattedReviews
    });
  } catch (error) {
    console.error('Get top reviews error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch top reviews',
    });
  }
};
