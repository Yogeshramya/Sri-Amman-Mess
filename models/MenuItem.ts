import mongoose, { Schema, type InferSchemaType, type Model } from 'mongoose';

const LocalizedSchema = new Schema(
  {
    en: { type: String, required: true, trim: true },
    ta: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const MenuItemSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    name: { type: LocalizedSchema, required: true },
    description: { type: LocalizedSchema, required: true },
    category: {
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
    foodType: {
      type: String,
      enum: ['veg', 'non-veg'],
      required: true,
    },
    price: { type: Number, default: null },
    image: { type: String, required: true, trim: true },
    imageAlt: { type: LocalizedSchema, required: true },
    isAvailable: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    isSignature: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    collection: 'menuitems',
  }
);

export type MenuItemDoc = InferSchemaType<typeof MenuItemSchema>;

export const MenuItemModel: Model<MenuItemDoc> =
  (mongoose.models.MenuItem as Model<MenuItemDoc>) ||
  mongoose.model<MenuItemDoc>('MenuItem', MenuItemSchema);
