const multer = require('multer');

// MEMORY STORAGE
const storage = multer.memoryStorage();

// ALLOWED FILE TYPES
const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
];

// FILE FILTER
const fileFilter = (req, file, cb) => {
    if (!allowedTypes.includes(file.mimetype)) {
        return cb(
            new Error(" Only JPG , PNG and WEBP images are allowed ")
        );
    }

    cb(null, true);
};

// MULTER CONFIGURATION 
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

module.exports = upload;