import mongoose, { Schema, type InferSchemaType, type Model } from 'mongoose';

const LocalizedOptionalSchema = new Schema(
  {
    en: { type: String, default: '' },
    ta: { type: String, default: '' },
  },
  { _id: false }
);

const SeoSettingsSchema = new Schema(
  {
    route: {
      type: String,
      enum: [
        'home',
        'breakfast',
        'veg-meals',
        'non-veg-meals',
        'fish-fry',
        'menu',
        'about',
        'gallery',
        'contact',
      ],
      required: true,
      unique: true,
    },
    title: { type: LocalizedOptionalSchema, required: true },
    description: { type: LocalizedOptionalSchema, required: true },
    keywords: {
      type: LocalizedOptionalSchema,
      default: () => ({ en: '', ta: '' }),
    },
    ogImage: { type: String, default: '' },
    isPublished: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    collection: 'seosettings',
  }
);

export type SeoSettingsDoc = InferSchemaType<typeof SeoSettingsSchema>;

export const SeoSettingsModel: Model<SeoSettingsDoc> =
  (mongoose.models.SeoSettings as Model<SeoSettingsDoc>) ||
  mongoose.model<SeoSettingsDoc>('SeoSettings', SeoSettingsSchema);
