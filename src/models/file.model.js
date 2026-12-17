const mongoose = require("mongoose");

const FileSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    fileName: {
        type: String,
        required: true,
        trim: true
    },

    fileType: {
        type: String,
        enum: ["pdf", "image", "video", "document", "other"],
        default: "other"
    },

    mimeType: {
        type: String,
        required: true
    },

    cloudinaryUrl: {
        type: String,
        required: true
    },

    publicId: {
        type: String,
        required: true
    },

    fileSize: {
        type: Number,
        required: true,
        min: 0
    }

}, { timestamps: true });

// Useful for fetching a user's files efficiently
FileSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model("File", FileSchema);
