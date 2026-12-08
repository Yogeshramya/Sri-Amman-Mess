import mongoose, { Schema, type InferSchemaType, type Model } from 'mongoose';

const LocalizedOptionalSchema = new Schema(
  {
    en: { type: String, default: '' },
    ta: { type: String, default: '' },
  },
  { _id: false }
);

const DailyHoursSchema = new Schema(
  {
    day: {
      type: String,
      enum: [
        'monday',
        'tuesday',
        'wednesday',
        'thursday',
        'friday',
        'saturday',
        'sunday',
      ],
      required: true,
    },
    open: { type: String, default: null },
    close: { type: String, default: null },
    isClosed: { type: Boolean, default: false },
  },
  { _id: false }
);

const BusinessSettingsSchema = new Schema(
  {
    key: {
      type: String,
      default: 'primary',
      unique: true,
    },
    name: { type: LocalizedOptionalSchema, required: true },
    tagline: { type: LocalizedOptionalSchema, required: true },
    description: { type: LocalizedOptionalSchema, required: true },
    priceRange: { type: String, default: null },
    menuPdfUrl: { type: String, default: null },
    contact: {
      phone: { type: String, default: '' },
      whatsapp: { type: String, default: '' },
      email: { type: String, default: '' },
    },
    address: {
      street: { type: String, default: '' },
      locality: { type: String, default: '' },
      city: { type: String, default: '' },
      district: { type: String, default: '' },
      state: { type: String, default: 'Tamil Nadu' },
      postalCode: { type: String, default: '' },
      country: { type: String, default: 'IN' },
      fullAddress: { type: LocalizedOptionalSchema, default: () => ({ en: '', ta: '' }) },
    },
    geo: {
      latitude: { type: Number, default: null },
      longitude: { type: Number, default: null },
    },
    maps: {
      googleMapsUrl: { type: String, default: '' },
      googleMapsEmbedUrl: { type: String, default: '' },
      googleBusinessProfileUrl: { type: String, default: '' },
      googleReviewUrl: { type: String, default: '' },
    },
    hours: {
      displayWorkingHours: {
        type: LocalizedOptionalSchema,
        default: () => ({ en: '', ta: '' }),
      },
      breakfastTimings: {
        type: LocalizedOptionalSchema,
        default: () => ({ en: '', ta: '' }),
      },
      lunchTimings: {
        type: LocalizedOptionalSchema,
        default: () => ({ en: '', ta: '' }),
      },
      schedule: { type: [DailyHoursSchema], default: [] },
    },
    social: {
      instagram: { type: String, default: '' },
      facebook: { type: String, default: '' },
      youtube: { type: String, default: '' },
    },
    confirmedFacilities: {
      takeaway: { type: Boolean, default: false },
      parking: { type: Boolean, default: false },
      delivery: { type: Boolean, default: false },
      paymentMethods: { type: LocalizedOptionalSchema, default: null },
    },
    isPublished: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    collection: 'businesssettings',
  }
);

export type BusinessSettingsDoc = InferSchemaType<typeof BusinessSettingsSchema>;

export const BusinessSettingsModel: Model<BusinessSettingsDoc> =
  (mongoose.models.BusinessSettings as Model<BusinessSettingsDoc>) ||
  mongoose.model<BusinessSettingsDoc>('BusinessSettings', BusinessSettingsSchema);
