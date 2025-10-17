 // ================================================================== //
        // === WEBSITE CONTENT CONFIGURATION === //
        // ================================================================== //
        const SITE_DATA = {
            shopName: 'حلويات إميسا',
            tagline: 'ذوق.. و.. مذاق',
            heroTitle: 'أصالة الحلويات الحمصية بين يديك',
            heroSubtitle: 'نقدم لكم أفخر أنواع الحلويات المحضرة بحب وشغف بأجود المكونات الطبيعية.',
            heroImage: 'غلاف.jpg',
            aboutImage: 'about.jpg',
            contactInfo: {
                phone: '+966 50 123 4567',
                whatsapp: '966501234567', // Use number without '+' for WhatsApp link
                instagram: 'https://instagram.com/emessasweets',
                address: 'طريق الشام جانب جامع خالد بن الوليد',
                city: 'حمص,سوريا' ,
                mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3377.5428641558015!2d36.71256562428161!3d34.721983282070575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15230ed96e4258e7%3A0x8f9a7aeac72ffab8!2z2K3ZhNmI2YrYp9iqINin2YXZitiz2Kc!5e1!3m2!1sar!2s!4v1760699302286!5m2!1sar!2s"
            },
            aboutText: 'في حلويات إميسا، نفخر بتقديم تجربة فريدة من نوعها لعشاق الحلويات الشرقية. بدأت قصتنا من شغفنا بالتراث الشامي العريق، وسعينا لنقل هذا الفن إلى كل بيت بنفس الجودة والطعم الأصيل. نستخدم أجود أنواع الفستق الحلبي، السمن البلدي، والمكونات الطبيعية لنصنع لكم حلويات تليق بمناسباتكم السعيدة.',
            productsSectionTitle: 'أشهر منتجاتنا',
            aboutSectionTitle: 'من نحن',
            contactSectionTitle: 'تواصل معنا',
        };

        const PRODUCTS = [
            {
                id: 1,
                name: 'مبرومة بالفستق',
                price: '١٢٠ ل.س / كيلو',
                imageSrc: 'منتج3.jpg',
                altText: 'طبق من حلوى المبرومة بالفستق الحلبي',
            },
            {
                id: 2,
                name: 'بقلاوة مشكلة',
                price: '١٠٠ ل.س / كيلو',
                imageSrc: "منتج1.jpg",
                altText: 'تشكيلة فاخرة من البقلاوة بالفستق والكاجو',
            },
            {
                id: 3,
                name: 'حلوى الفستق الخاصة',
                price: '١٥٠ ل.س / كيلو',
                imageSrc: "منتج2.jpg",
                altText: 'صينية كبيرة من حلوى الفستق الخاصة',
            },
            {
                id: 4,
                name: 'أصابع الفستق',
                price: '١١٠ ل.س / كيلو',
                imageSrc: 'ff.jpg',
                altText: 'قطع من حلوى أصابع الفستق المقرمشة',
            },
        ];

        // ================================================================== //
        // === APPLICATION LOGIC (No need to edit below) === //
        // ================================================================== //
        document.addEventListener('DOMContentLoaded', () => {
            populateContent();
            populateProducts();
            setupEventListeners();
        });

        function populateContent() {
            // Header
            document.getElementById('contact-city').textContent = SITE_DATA.contactInfo.city;
            const phoneTopLink = document.getElementById('contact-phone-top');
            phoneTopLink.textContent = SITE_DATA.contactInfo.phone;
            phoneTopLink.href = `tel:${SITE_DATA.contactInfo.phone}`;
            document.getElementById('shop-name-nav').textContent = SITE_DATA.shopName;

            // Hero
            const heroSection = document.getElementById('home');
            heroSection.style.backgroundImage = `url(${SITE_DATA.heroImage})`;
            document.getElementById('hero-title').textContent = SITE_DATA.heroTitle;
            document.getElementById('hero-subtitle').textContent = SITE_DATA.heroSubtitle;

            // Section Titles
            document.getElementById('products-section-title').textContent = SITE_DATA.productsSectionTitle;
            document.getElementById('about-section-title').textContent = SITE_DATA.aboutSectionTitle;
            document.getElementById('contact-section-title').textContent = SITE_DATA.contactSectionTitle;

            // About Section
            document.getElementById('about-image').src = SITE_DATA.aboutImage;
            document.getElementById('about-text').textContent = SITE_DATA.aboutText;
            
            // Contact Section
            document.getElementById('contact-address').textContent = `${SITE_DATA.contactInfo.address}, ${SITE_DATA.contactInfo.city}`;
            const phoneLink = document.getElementById('contact-phone');
            phoneLink.href = `tel:${SITE_DATA.contactInfo.phone}`;
            document.getElementById('contact-phone-text').textContent = SITE_DATA.contactInfo.phone;
            document.getElementById('contact-whatsapp').href = `https://wa.me/${SITE_DATA.contactInfo.whatsapp}`;
            document.getElementById('contact-instagram').href = SITE_DATA.contactInfo.instagram;
            document.getElementById('map-embed').src = SITE_DATA.contactInfo.mapEmbedUrl;
            
            // Footer
            document.getElementById('footer-text').textContent = `© ${new Date().getFullYear()} ${SITE_DATA.shopName}. جميع الحقوق محفوظة.`;
        }

        function populateProducts() {
            const productGrid = document.getElementById('product-grid');
            if (!productGrid) return;

            productGrid.innerHTML = PRODUCTS.map(product => `
                <div class="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
                    <div class="aspect-w-1 aspect-h-1 w-full">
                        <img src="${product.imageSrc}" alt="${product.altText}" class="object-cover w-full h-full" width="400" height="400" loading="lazy" />
                    </div>
                    <div class="p-6 flex flex-col flex-grow">
                        <h3 class="text-xl font-bold text-stone-800 mb-2">${product.name}</h3>
                        <p class="text-amber-600 font-semibold mb-4 flex-grow">${product.price}</p>
                        <button
                            data-product-name="${product.name}"
                            class="order-now-btn w-full mt-auto bg-emerald-700 text-white py-2 px-4 rounded-md font-bold hover:bg-emerald-800 transition-colors duration-300"
                            aria-label="اطلب الآن ${product.name}">
                            اطلب الآن
                        </button>
                    </div>
                </div>
            `).join('');
        }

        function setupEventListeners() {
            // Mobile Menu Toggle
            const mobileMenuButton = document.getElementById('mobile-menu-button');
            const mobileMenu = document.getElementById('mobile-menu');
            const menuIconOpen = document.getElementById('menu-icon-open');
            const menuIconClose = document.getElementById('menu-icon-close');
            
            mobileMenuButton.addEventListener('click', () => {
                const isExpanded = mobileMenu.classList.contains('hidden');
                mobileMenuButton.setAttribute('aria-expanded', isExpanded);
                mobileMenu.classList.toggle('hidden');
                menuIconOpen.classList.toggle('hidden');
                menuIconClose.classList.toggle('hidden');
            });

            // Close mobile menu when a link is clicked
            document.querySelectorAll('.mobile-nav-link').forEach(link => {
                link.addEventListener('click', () => {
                     mobileMenuButton.setAttribute('aria-expanded', 'false');
                     mobileMenu.classList.add('hidden');
                     menuIconOpen.classList.remove('hidden');
                     menuIconClose.classList.add('hidden');
                });
            });

            // Order Now Buttons (Event Delegation)
            document.body.addEventListener('click', event => {
                if (event.target.classList.contains('order-now-btn')) {
                    const productName = event.target.dataset.productName;
                    const message = `مرحباً، أود طلب "${productName}".`;
                    const encodedMessage = encodeURIComponent(message);
                    const whatsappUrl = `https://wa.me/${SITE_DATA.contactInfo.whatsapp}?text=${encodedMessage}`;
                    window.open(whatsappUrl, '_blank');
                }
            });

            // Contact Form
            const contactForm = document.getElementById('contact-form');
            const formError = document.getElementById('form-error');
            const formSuccessMessage = document.getElementById('form-success-message');
            
            contactForm.addEventListener('submit', event => {
                event.preventDefault();
                const formData = new FormData(contactForm);
                const name = formData.get('name');
                const email = formData.get('email');
                const message = formData.get('message');
                
                formError.classList.add('hidden');

                if (!name || !email || !message) {
                    formError.textContent = 'الرجاء تعبئة جميع الحقول.';
                    formError.classList.remove('hidden');
                    return;
                }
                if (!/\\S+@\\S+\\.\\S+/.test(email)) {
                    formError.textContent = 'الرجاء إدخال بريد إلكتروني صحيح.';
                    formError.classList.remove('hidden');
                    return;
                }

                console.log('Form submitted:', { name, email, message });

                // Show success message and hide form
                contactForm.classList.add('hidden');
                formSuccessMessage.classList.remove('hidden');

                setTimeout(() => {
                    formSuccessMessage.classList.add('hidden');
                    contactForm.classList.remove('hidden');
                    contactForm.reset();
                }, 5000);
            });
        }