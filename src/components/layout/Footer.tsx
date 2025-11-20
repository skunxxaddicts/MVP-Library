export function Footer() {
  return (
    <footer className="bg-white py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        {/* Logo and Description */}
        <div className="flex flex-col items-center text-center mb-6 md:mb-8">
          <div className="flex items-center gap-2 mb-4 md:mb-6">
            <img
              src="/Logo.svg"
              alt="Booky Logo"
              className="h-8 w-8 md:h-[42px] md:w-[42px]"
              style={{
                filter:
                  'invert(23%) sepia(88%) saturate(1789%) hue-rotate(210deg) brightness(95%) contrast(94%)',
              }}
            />
            <span className="text-xl md:text-2xl font-bold text-neutral-900">Booky</span>
          </div>

          <p className="text-sm md:text-md text-neutral-600 font-medium max-w-[90%] md:max-w-[1200px] mb-8 md:mb-12 px-2 md:px-4">
            Discover inspiring stories & timeless knowledge, ready to borrow
            anytime. Explore online or visit our nearest library branch.
          </p>
        </div>

        {/* Social Media */}
        <div className="flex flex-col items-center">
          <p className="text-sm md:text-md font-bold text-neutral-900 mb-4 md:mb-6">
            Follow on Social Media
          </p>
          <div className="flex gap-3 md:gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 w-10 md:h-12 md:w-12 rounded-full flex items-center justify-center text-neutral-900 hover:bg-primary-100 hover:border-primary-300 transition-all"
              aria-label="Facebook"
            >
              <img src="/facebook.svg" alt="Facebook" className="h-8 w-8 md:h-10 md:w-10" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 w-10 md:h-12 md:w-12 rounded-full flex items-center justify-center text-neutral-900 hover:bg-primary-100 hover:border-primary-300 transition-all"
              aria-label="Instagram"
            >
              <img src="/instagram.svg" alt="Instagram" className="h-8 w-8 md:h-10 md:w-10" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 w-10 md:h-12 md:w-12 rounded-full flex items-center justify-center text-neutral-900 hover:bg-primary-100 hover:border-primary-300 transition-all"
              aria-label="LinkedIn"
            >
              <img src="/linkedin.svg" alt="LinkedIn" className="h-8 w-8 md:h-10 md:w-10" />
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 w-10 md:h-12 md:w-12 rounded-full flex items-center justify-center text-neutral-900 hover:bg-primary-100 hover:border-primary-300 transition-all"
              aria-label="TikTok"
            >
              <img src="/tiktok.svg" alt="TikTok" className="h-8 w-8 md:h-10 md:w-10" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
