const cloudinary = require('cloudinary').v2;

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

class ImageService {

    // UPLOAD IMAGE
    async uploadImage(fileBuffer) {
        return new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                {
                    folder: 'rbac/users',
                    resource_type: 'image'
                },
                (error, result) => {
                    if (error) {
                        return reject(error);
                    }

                    resolve({
                        url: result.secure_url,
                        publicId: result.public_id
                    });
                }
            );

            stream.end(fileBuffer);
        });
    }

    // DELETE IMAGE
    async deleteImage(publicId) {
        if (!publicId) return null;

        return cloudinary.uploader.destroy(publicId);
    }
}

module.exports = new ImageService();