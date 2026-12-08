import mongoose, { Schema, type InferSchemaType, type Model } from 'mongoose';

const LocalizedSchema = new Schema(
  {
    en: { type: String, required: true, trim: true },
    ta: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const CategorySchema = new Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    slug: {
      type: String,
      enum: ['breakfast', 'veg-meals', 'non-veg-meals', 'fish-fry'],
      required: true,
      unique: true,
    },
    menuFilter: {
      type: String,
      enum: [
        'breakfast',
        'veg-meals',
        'non-veg-meals',
        'side-dishes',
        'signature-specials',
      ],
      required: true,
    },
    href: { type: String, required: true, trim: true },
    title: { type: LocalizedSchema, required: true },
    description: { type: LocalizedSchema, required: true },
    image: { type: String, required: true, trim: true },
    imageAlt: { type: LocalizedSchema, required: true },
    foodType: {
      type: String,
      enum: ['veg', 'non-veg', 'both'],
      default: 'both',
    },
    sortOrder: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    collection: 'categories',
  }
);

export type CategoryDoc = InferSchemaType<typeof CategorySchema>;

export const CategoryModel: Model<CategoryDoc> =
  (mongoose.models.Category as Model<CategoryDoc>) ||
  mongoose.model<CategoryDoc>('Category', CategorySchema);
