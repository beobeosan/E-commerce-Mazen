// Image Manager - يدير الصور من ملف JSON
class ImageManager {
    constructor() {
        this.images = null;
        this.loadImages();
    }

    async loadImages() {
        try {
            const response = await fetch('./images.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            this.images = await response.json();
            console.log('تم تحميل الصور بنجاح:', this.images);
            // تحديث الصور فور تحميلها
            this.updateAllImages();
        } catch (error) {
            console.error('خطأ في تحميل الصور:', error);
            // إعادة المحاولة بعد 3 ثوان
            setTimeout(() => this.loadImages(), 3000);
        }
    }

    getImage(path) {
        if (!this.images) {
            console.warn('الصور لم يتم تحميلها بعد');
            return '';
        }

        const keys = path.split('.');
        let current = this.images;

        for (const key of keys) {
            if (current && current[key]) {
                current = current[key];
            } else {
                console.warn(`لم يتم العثور على الصورة: ${path}`);
                return '';
            }
        }

        return current;
    }

    updateAllImages() {
        if (!this.images) {
            console.warn('الصور لم يتم تحميلها بعد');
            // إعادة المحاولة بعد ثانية واحدة
            setTimeout(() => this.updateAllImages(), 1000);
            return;
        }

        console.log('بدء تحديث الصور...');

        const imageElements = document.querySelectorAll('[data-image]');
        imageElements.forEach(element => {
            const imagePath = element.getAttribute('data-image');
            const imageUrl = this.getImage(imagePath);
            
            if (imageUrl) {
                if (element.tagName === 'IMG') {
                    element.src = imageUrl;
                    console.log(`تم تحديث صورة: ${imagePath}`);
                } else {
                    element.style.backgroundImage = `url(${imageUrl})`;
                    console.log(`تم تحديث خلفية: ${imagePath}`);
                }
            } else {
                console.warn(`لم يتم العثور على الصورة: ${imagePath}`);
            }
        });

        const bgImageElements = document.querySelectorAll('[data-bg-image]');
        bgImageElements.forEach(element => {
            const imagePath = element.getAttribute('data-bg-image');
            const imageUrl = this.getImage(imagePath);
            
            if (imageUrl) {
                element.style.backgroundImage = `url(${imageUrl})`;
                element.style.backgroundSize = 'cover';
                element.style.backgroundPosition = 'center';
                element.style.backgroundRepeat = 'no-repeat';
                console.log(`تم تحديث خلفية: ${imagePath}`);
            } else {
                console.warn(`لم يتم العثور على الصورة: ${imagePath}`);
            }
        });

        console.log('تم تحديث جميع الصور');
    }

    updateImage(elementId, imagePath) {
        const element = document.getElementById(elementId);
        if (element) {
            const imageUrl = this.getImage(imagePath);
            if (imageUrl) {
                if (element.tagName === 'IMG') {
                    element.src = imageUrl;
                } else {
                    element.style.backgroundImage = `url(${imageUrl})`;
                }
            }
        }
    }

    getCategoryImages(category) {
        if (!this.images || !this.images.products || !this.images.products[category]) {
            return {};
        }
        return this.images.products[category];
    }

    getProfileImage() {
        return this.getImage('profile.profile7');
    }
}

const imageManager = new ImageManager();

document.addEventListener('DOMContentLoaded', function() {
    console.log('تم تحميل الصفحة، بدء تحميل الصور...');
    // الصور ستُحدث تلقائياً عند تحميلها من JSON
});

window.imageManager = imageManager;
