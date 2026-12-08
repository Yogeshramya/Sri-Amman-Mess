import mongoose, { Schema, type InferSchemaType, type Model } from 'mongoose';

const LocalizedSchema = new Schema(
  {
    en: { type: String, required: true, trim: true },
    ta: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const GalleryItemSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    category: {
      type: String,
      enum: ['breakfast', 'meals', 'fish-fry', 'side-dishes', 'restaurant'],
      required: true,
    },
    image: { type: String, required: true, trim: true },
    alt: { type: LocalizedSchema, required: true },
    caption: { type: LocalizedSchema, required: true },
    width: { type: Number, default: 1200 },
    height: { type: Number, default: 900 },
    sortOrder: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    collection: 'gallery',
  }
);

export type GalleryItemDoc = InferSchemaType<typeof GalleryItemSchema>;

export const GalleryItemModel: Model<GalleryItemDoc> =
  (mongoose.models.GalleryItem as Model<GalleryItemDoc>) ||
  mongoose.model<GalleryItemDoc>('GalleryItem', GalleryItemSchema);
