// Default Configuration
const defaultConfig = {
  hero_headline: "Wujudkan Website Impian Bisnis Anda dengan Harga Terjangkau",
  hero_tagline: "Solusi Digital Terpercaya untuk UMKM dan Bisnis Lokal Banyumas",
  company_vision: "Menjadi partner digital terpercaya bagi UMKM dan bisnis lokal untuk berkembang dan bersaing di era digital",
  owner1_name: "Dimas Prasetyo",
  owner1_position: "Co-Founder & Lead Developer",
  owner1_bio: "Berpengalaman 5+ tahun di bidang web development dengan spesialisasi full-stack development",
  owner2_name: "Rina Kusumawati",
  owner2_position: "Co-Founder & UI/UX Designer",
  owner2_bio: "Ahli dalam menciptakan desain yang user-friendly dan menarik dengan pengalaman 4+ tahun",
  whatsapp_number: "6281234567890",
  company_email: "info@inovasidigital.id",
  company_address: "Jl. Jenderal Sudirman No. 123, Purwokerto, Banyumas, Jawa Tengah",
  background_color: "#667eea",
  surface_color: "#ffffff",
  text_color: "#1f2937",
  primary_action_color: "#764ba2",
  secondary_action_color: "#667eea",
  font_family: "Plus Jakarta Sans",
  font_size: 16
};

// Configuration Change Handler
async function onConfigChange(config) {
  const baseSize = config.font_size || defaultConfig.font_size;
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';
  
  // Update text content
  const heroHeadline = document.getElementById('hero-headline');
  const heroTagline = document.getElementById('hero-tagline');
  const companyVision = document.getElementById('company-vision');
  
  if (heroHeadline) heroHeadline.textContent = config.hero_headline || defaultConfig.hero_headline;
  if (heroTagline) heroTagline.textContent = config.hero_tagline || defaultConfig.hero_tagline;
  if (companyVision) companyVision.textContent = config.company_vision || defaultConfig.company_vision;
  
  // Update owner info
  const owner1Name = document.getElementById('owner1-name');
  const owner1Position = document.getElementById('owner1-position');
  const owner1Bio = document.getElementById('owner1-bio');
  const owner2Name = document.getElementById('owner2-name');
  const owner2Position = document.getElementById('owner2-position');
  const owner2Bio = document.getElementById('owner2-bio');
  
  if (owner1Name) owner1Name.textContent = config.owner1_name || defaultConfig.owner1_name;
  if (owner1Position) owner1Position.textContent = config.owner1_position || defaultConfig.owner1_position;
  if (owner1Bio) owner1Bio.textContent = config.owner1_bio || defaultConfig.owner1_bio;
  if (owner2Name) owner2Name.textContent = config.owner2_name || defaultConfig.owner2_name;
  if (owner2Position) owner2Position.textContent = config.owner2_position || defaultConfig.owner2_position;
  if (owner2Bio) owner2Bio.textContent = config.owner2_bio || defaultConfig.owner2_bio;
  
  // Update contact info
  const whatsappNum = config.whatsapp_number || defaultConfig.whatsapp_number;
  const email = config.company_email || defaultConfig.company_email;
  const address = config.company_address || defaultConfig.company_address;
  
  const whatsappNumber = document.getElementById('whatsapp-number');
  const companyEmail = document.getElementById('company-email');
  const companyAddress = document.getElementById('company-address');
  
  if (whatsappNumber) whatsappNumber.textContent = '+' + whatsappNum.replace(/^0/, '62').replace(/(\d{2})(\d{3})(\d{4})(\d{4})/, '$1 $2-$3-$4');
  if (companyEmail) companyEmail.textContent = email;
  if (companyAddress) companyAddress.textContent = address;
  
  // Update colors
  const bgColor = config.background_color || defaultConfig.background_color;
  const surfaceColor = config.surface_color || defaultConfig.surface_color;
  const textColor = config.text_color || defaultConfig.text_color;
  const primaryColor = config.primary_action_color || defaultConfig.primary_action_color;
  const secondaryColor = config.secondary_action_color || defaultConfig.secondary_action_color;
  
  document.querySelectorAll('.gradient-bg').forEach(el => {
    el.style.background = `linear-gradient(135deg, ${secondaryColor} 0%, ${primaryColor} 100%)`;
  });
  
  document.querySelectorAll('.gradient-text').forEach(el => {
    el.style.background = `linear-gradient(135deg, ${secondaryColor} 0%, ${primaryColor} 100%)`;
    el.style.webkitBackgroundClip = 'text';
    el.style.webkitTextFillColor = 'transparent';
    el.style.backgroundClip = 'text';
  });
  
  document.body.style.backgroundColor = surfaceColor;
  document.body.style.color = textColor;
  
  // Update font family
  document.body.style.fontFamily = `'${customFont}', ${baseFontStack}`;
  
  // Update font sizes
  document.body.style.fontSize = `${baseSize}px`;
  
  const h1Elements = document.querySelectorAll('h1');
  h1Elements.forEach(el => {
    el.style.fontSize = `${baseSize * 2.5}px`;
  });
  
  const h2Elements = document.querySelectorAll('h2');
  h2Elements.forEach(el => {
    el.style.fontSize = `${baseSize * 2}px`;
  });
  
  const h3Elements = document.querySelectorAll('h3');
  h3Elements.forEach(el => {
    el.style.fontSize = `${baseSize * 1.25}px`;
  });
}

// Capabilities Mapping
function mapToCapabilities(config) {
  return {
    recolorables: [
      {
        get: () => config.background_color || defaultConfig.background_color,
        set: (value) => {
          config.background_color = value;
          if (window.elementSdk) {
            window.elementSdk.setConfig({ background_color: value });
          }
        }
      },
      {
        get: () => config.surface_color || defaultConfig.surface_color,
        set: (value) => {
          config.surface_color = value;
          if (window.elementSdk) {
            window.elementSdk.setConfig({ surface_color: value });
          }
        }
      },
      {
        get: () => config.text_color || defaultConfig.text_color,
        set: (value) => {
          config.text_color = value;
          if (window.elementSdk) {
            window.elementSdk.setConfig({ text_color: value });
          }
        }
      },
      {
        get: () => config.primary_action_color || defaultConfig.primary_action_color,
        set: (value) => {
          config.primary_action_color = value;
          if (window.elementSdk) {
            window.elementSdk.setConfig({ primary_action_color: value });
          }
        }
      },
      {
        get: () => config.secondary_action_color || defaultConfig.secondary_action_color,
        set: (value) => {
          config.secondary_action_color = value;
          if (window.elementSdk) {
            window.elementSdk.setConfig({ secondary_action_color: value });
          }
        }
      }
    ],
    borderables: [],
    fontEditable: {
      get: () => config.font_family || defaultConfig.font_family,
      set: (value) => {
        config.font_family = value;
        if (window.elementSdk) {
          window.elementSdk.setConfig({ font_family: value });
        }
      }
    },
    fontSizeable: {
      get: () => config.font_size || defaultConfig.font_size,
      set: (value) => {
        config.font_size = value;
        if (window.elementSdk) {
          window.elementSdk.setConfig({ font_size: value });
        }
      }
    }
  };
}

// Edit Panel Values Mapping
function mapToEditPanelValues(config) {
  return new Map([
    ["hero_headline", config.hero_headline || defaultConfig.hero_headline],
    ["hero_tagline", config.hero_tagline || defaultConfig.hero_tagline],
    ["company_vision", config.company_vision || defaultConfig.company_vision],
    ["owner1_name", config.owner1_name || defaultConfig.owner1_name],
    ["owner1_position", config.owner1_position || defaultConfig.owner1_position],
    ["owner1_bio", config.owner1_bio || defaultConfig.owner1_bio],
    ["owner2_name", config.owner2_name || defaultConfig.owner2_name],
    ["owner2_position", config.owner2_position || defaultConfig.owner2_position],
    ["owner2_bio", config.owner2_bio || defaultConfig.owner2_bio],
    ["whatsapp_number", config.whatsapp_number || defaultConfig.whatsapp_number],
    ["company_email", config.company_email || defaultConfig.company_email],
    ["company_address", config.company_address || defaultConfig.company_address]
  ]);
}

// Initialize Element SDK (if available)
if (window.elementSdk) {
  window.elementSdk.init({
    defaultConfig,
    onConfigChange,
    mapToCapabilities,
    mapToEditPanelValues
  });
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Close mobile menu when clicking a link
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const answer = button.nextElementSibling;
    const icon = button.querySelector('svg');
    const isOpen = !answer.classList.contains('hidden');
    
    // Close all other FAQs
    document.querySelectorAll('.faq-answer').forEach(a => {
      if (a !== answer) {
        a.classList.add('hidden');
      }
    });
    document.querySelectorAll('.faq-question svg').forEach(i => {
      if (i !== icon) {
        i.style.transform = 'rotate(0deg)';
      }
    });
    
    // Toggle current FAQ
    answer.classList.toggle('hidden');
    icon.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
  });
});

// Contact Form Submission
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

if (contactForm && formMessage) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const service = formData.get('service');
    const message = formData.get('message');
    
    // Create WhatsApp message
    const whatsappMessage = `Halo! Saya ${name}%0A%0AEmail: ${email}%0ANo. WhatsApp: ${phone}%0ALayanan: ${service}%0A%0APesan: ${message}`;
    const config = window.elementSdk ? window.elementSdk.config : defaultConfig;
    const whatsappNum = config.whatsapp_number || defaultConfig.whatsapp_number;
    const whatsappUrl = `https://wa.me/${whatsappNum}?text=${whatsappMessage}`;
    
    // Show success message
    formMessage.textContent = 'Terima kasih! Anda akan diarahkan ke WhatsApp...';
    formMessage.className = 'mt-4 p-4 rounded-lg bg-green-100 text-green-800';
    formMessage.classList.remove('hidden');
    
    // Open WhatsApp
    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      contactForm.reset();
      formMessage.classList.add('hidden');
    }, 1500);
  });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
