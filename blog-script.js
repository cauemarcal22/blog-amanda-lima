// Mobile Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// Active Navigation Link
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// Animated Counter for Impact Metrics
function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }

    if (target >= 1000000) {
      element.textContent = '+' + (current / 1000000).toFixed(1) + 'M';
    } else if (target >= 1000) {
      element.textContent = '+' + (current / 1000).toFixed(0) + 'K';
    } else {
      element.textContent = '+' + Math.floor(current);
    }
  }, 16);
}

// Intersection Observer for Metrics Animation
const metricsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
      entry.target.classList.add('animated');
      const numberElement = entry.target.querySelector('.metric-number');
      const targetValue = parseInt(numberElement.getAttribute('data-count'));
      animateCounter(numberElement, targetValue);
    }
  });
}, { threshold: 0.5 });

// Observe all metric cards
document.querySelectorAll('.metric-card').forEach(card => {
  metricsObserver.observe(card);
});

// Portfolio Filters
const filterBtns = document.querySelectorAll('.filter-btn');
const allPortfolioCards = document.querySelectorAll('.portfolio-card');
const filterSelect = document.getElementById('portfolio-filter-select');

// Function to filter portfolio cards
function filterPortfolio(filterValue) {
  allPortfolioCards.forEach(card => {
    if (filterValue === 'todas') {
      card.classList.remove('hidden');
    } else {
      const cardCategory = card.getAttribute('data-category');
      if (cardCategory === filterValue) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    }
  });
}

// Desktop filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filterValue = btn.getAttribute('data-filter');
    filterPortfolio(filterValue);
  });
});

// Mobile filter dropdown
if (filterSelect) {
  filterSelect.addEventListener('change', (e) => {
    const filterValue = e.target.value;
    filterPortfolio(filterValue);
  });
}

// Campaign Detail Modal
const campaignLinks = document.querySelectorAll('.campaign-link');
const modal = document.getElementById('portfolio-modal');
const modalBody = document.getElementById('modal-body');
const modalClose = document.querySelector('.modal-close');

// Portfolio data
const portfolioData = {
  'beleza-natural': {
    title: 'Campanha Beleza Natural',
    subtitle: 'Linha de produtos para cuidados com a pele',
    videoUrl: '/videos/beleza-natural/campanha-principal.mp4',
    localImages: '/images/campanhas/beleza-natural/',
    images: [
      'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3762851/pexels-photo-3762851.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: `
      <h3>Objetivos da Campanha</h3>
      <p>A Beleza Natural buscava aumentar o conhecimento da marca entre o público jovem adulto (18-35 anos) e impulsionar as vendas de sua nova linha de cuidados faciais. O desafio era comunicar os benefícios dos produtos de forma autêntica e engajante.</p>
      
      <h3>Estratégia Desenvolvida</h3>
      <p>Criamos uma campanha focada em "beleza real" e "cuidado autêntico". Desenvolvemos uma série de 5 vídeos mostrando minha rotina de skincare matinal e noturna, utilizando os produtos da marca de forma natural e espontânea.</p>
      
      <h3>Resultados Alcançados</h3>
      <p>A campanha superou todas as expectativas com +150.000 visualizações orgânicas, taxa de engajamento de 8.5% e aumento de 25% nas vendas online durante o período da campanha. O vídeo principal se tornou viral no TikTok e Instagram Reels.</p>
    `,
    stats: [
      { number: '150K+', label: 'Visualizações' },
      { number: '8.5%', label: 'Taxa Engajamento' },
      { number: '25%', label: 'Aumento Vendas' },
      { number: '2.3K', label: 'Comentários' }
    ]
  },
  'super-premium': {
    title: 'Campanha Super Premium',
    subtitle: 'Promoção especial produtos orgânicos',
    videoUrl: '/videos/super-premium/vida-saudavel.mp4',
    localImages: '/images/campanhas/super-premium/',
    images: [
      'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1153369/pexels-photo-1153369.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: `
      <h3>Objetivos da Campanha</h3>
      <p>O Super Premium queria destacar sua linha de produtos orgânicos e sustentáveis, aumentando o tráfego nas lojas físicas e vendas online. O foco era educar o consumidor sobre os benefícios dos alimentos orgânicos.</p>
      
      <h3>Estratégia Desenvolvida</h3>
      <p>Criamos uma campanha educativa "Vida Saudável Começa no Mercado". Produzi 8 vídeos curtos mostrando como escolher produtos orgânicos, receitas rápidas e saudáveis, além de dicas de armazenamento.</p>
      
      <h3>Resultados Alcançados</h3>
      <p>A campanha gerou +300.000 impressões, aumentou o tráfego no site em 40% e resultou em 15% de aumento nas vendas de produtos orgânicos. Os vídeos foram compartilhados nas redes sociais do supermercado.</p>
    `,
    stats: [
      { number: '300K+', label: 'Impressões' },
      { number: '40%', label: 'Aumento Tráfego' },
      { number: '15%', label: 'Vendas Orgânicos' },
      { number: '1.8K', label: 'Shares' }
    ]
  },
  'moda-style': {
    title: 'Campanha Moda & Style',
    subtitle: 'Coleção verão 2025',
    videoUrl: '/videos/moda-style/verao-2025.mp4',
    localImages: '/images/campanhas/moda-style/',
    images: [
      'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1381556/pexels-photo-1381556.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: `
      <h3>Objetivos da Campanha</h3>
      <p>A Moda & Style lançava sua coleção verão 2025 e precisava gerar buzz e conversões entre o público feminino 20-40 anos. O objetivo era mostrar versatilidade e qualidade das peças.</p>
      
      <h3>Estratégia Desenvolvida</h3>
      <p>Desenvolvemos a campanha "Verão Sem Limites" com 12 looks diferentes para diversas ocasiões. Criei vídeos de "get ready with me", combinações de peças e dicas de styling para maximizar o guarda-roupa.</p>
      
      <h3>Resultados Alcançados</h3>
      <p>A campanha alcançou +200.000 usuários únicos, gerou taxa de engajamento de 12% e converteu 60% mais vendas online durante o período. Vários looks se tornaram trending no Instagram.</p>
    `,
    stats: [
      { number: '200K+', label: 'Usuários Únicos' },
      { number: '12%', label: 'Engajamento' },
      { number: '60%', label: 'Mais Conversões' },
      { number: '3.2K', label: 'Salvos' }
    ]
  },
  'gourmet-foods': {
    title: 'Campanha Gourmet Foods',
    subtitle: 'Delivery de pratos especiais',
    videoUrl: '/videos/gourmet-foods/gourmet-todo-dia.mp4',
    localImages: '/images/campanhas/gourmet-foods/',
    images: [
      'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: `
      <h3>Objetivos da Campanha</h3>
      <p>A Gourmet Foods queria expandir seu serviço de delivery e educar o mercado sobre pratos gourmet acessíveis. O desafio era quebrar a percepção de que comida gourmet é apenas para ocasiões especiais.</p>
      
      <h3>Estratégia Desenvolvida</h3>
      <p>Criamos "Gourmet Todo Dia" - uma série de 10 vídeos mostrando diferentes pratos em situações cotidianas. Destaquei a qualidade, sabor e conveniência do delivery, sempre de forma natural e apetitosa.</p>
      
      <h3>Resultados Alcançados</h3>
      <p>Alcançamos +120.000 visualizações, aumento de 35% nos pedidos online e expansão da base de clientes em 28%. Os vídeos geraram várias menções espontâneas de seguidores testando os pratos.</p>
    `,
    stats: [
      { number: '120K+', label: 'Visualizações' },
      { number: '35%', label: 'Aumento Pedidos' },
      { number: '28%', label: 'Novos Clientes' },
      { number: '950', label: 'Menções' }
    ]
  }
};

// Function to check if local images exist and load them
async function loadLocalImages(basePath, fallbackImages) {
  const localImages = [];
  
  // Try to load up to 6 local images
  for (let i = 1; i <= 6; i++) {
    try {
      const imagePath = `${basePath}foto${i}.jpg`;
      const response = await fetch(imagePath, { method: 'HEAD' });
      if (response.ok) {
        localImages.push(imagePath);
      } else {
        // Try PNG format
        const pngPath = `${basePath}foto${i}.png`;
        const pngResponse = await fetch(pngPath, { method: 'HEAD' });
        if (pngResponse.ok) {
          localImages.push(pngPath);
        }
      }
    } catch (error) {
      // Image doesn't exist, continue
    }
  }
  
  // Return local images if found, otherwise use fallback
  return localImages.length > 0 ? localImages : fallbackImages;
}

// Function to check if video exists
async function checkVideoExists(videoUrl) {
  try {
    const response = await fetch(videoUrl, { method: 'HEAD' });
    return response.ok;
  } catch (error) {
    return false;
  }
}

// Open modal when clicking on campaign link
campaignLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();

    const campaignId = link.getAttribute('data-campaign');
    const data = portfolioData[campaignId];

    if (data) {
      loadModalContent(data, campaignId);
    }
  });
});

// Close modal
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

function closeModal() {
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Load modal content
async function loadModalContent(data, companyId) {
  // Show loading state
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
  modalBody.innerHTML = `
    <div style="text-align: center; padding: 3rem;">
      <div style="display: inline-block; width: 40px; height: 40px; border: 4px solid #f3f3f3; border-top: 4px solid #8b5cf6; border-radius: 50%; animation: spin 1s linear infinite;"></div>
      <p style="margin-top: 1rem; color: #666;">Carregando campanha...</p>
    </div>
  `;
  
  // Check if video exists
  const videoExists = await checkVideoExists(data.videoUrl);
  
  // Load local images if available
  const imagesToUse = data.localImages ? 
    await loadLocalImages(data.localImages, data.images) : 
    data.images;
  
  modalBody.innerHTML = `
    <div class="campaign-details">
      <div class="campaign-header">
        <h2 class="campaign-title">${data.title}</h2>
        <p class="campaign-subtitle">${data.subtitle}</p>
      </div>
      
      <div class="campaign-video">
        ${videoExists ? `
          <video controls class="campaign-video-player" poster="${data.images ? data.images[0] : ''}">
            <source src="${data.videoUrl}" type="video/mp4">
            <div class="video-placeholder">
              <i class="fas fa-play-circle" style="font-size: 3rem; margin-bottom: 1rem;"></i>
              <p>Seu navegador não suporta vídeos HTML5</p>
            </div>
          </video>
        ` : `
          <div class="video-placeholder">
            <i class="fas fa-play-circle" style="font-size: 3rem; margin-bottom: 1rem;"></i>
            <p>Vídeo publicitário produzido por Amanda Lima</p>
            <small style="color: #666; font-size: 0.8rem;">Vídeo será adicionado em breve</small>
          </div>
        `}
      </div>
      
      <div class="campaign-carousel">
        <h3 style="margin-bottom: 1rem; color: var(--text-dark);">Fotos da Campanha</h3>
        <div class="carousel-container">
          <div class="carousel-slides" id="carousel-slides">
            ${imagesToUse ? imagesToUse.map((img, index) => `
              <div class="carousel-slide">
                <img src="${img}" alt="Foto ${index + 1} da campanha" class="carousel-image" />
              </div>
            `).join('') : `
              <div class="carousel-slide">Foto 1 da campanha</div>
              <div class="carousel-slide">Foto 2 da campanha</div>
              <div class="carousel-slide">Foto 3 da campanha</div>
              <div class="carousel-slide">Foto 4 da campanha</div>
            `}
          </div>
          <button class="carousel-nav carousel-prev"><</button>
          <button class="carousel-nav carousel-next">></button>
        </div>
      </div>
      
      <div class="campaign-description">
        ${data.description}
      </div>
      
      <div class="campaign-stats">
        ${data.stats.map(stat => `
          <div class="stat-item">
            <span class="stat-number">${stat.number}</span>
            <span class="stat-label">${stat.label}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  
  // Initialize carousel
  initCarousel();
}

// Carousel functionality
function initCarousel() {
  const slides = document.getElementById('carousel-slides');
  const prevBtn = document.querySelector('.carousel-prev');
  const nextBtn = document.querySelector('.carousel-next');
  let currentSlide = 0;
  const totalSlides = slides.children.length;
  
  prevBtn.addEventListener('click', () => {
    currentSlide = currentSlide === 0 ? totalSlides - 1 : currentSlide - 1;
    updateCarousel();
  });
  
  nextBtn.addEventListener('click', () => {
    currentSlide = currentSlide === totalSlides - 1 ? 0 : currentSlide + 1;
    updateCarousel();
  });
  
  function updateCarousel() {
    slides.style.transform = `translateX(-${currentSlide * 100}%)`;
  }
}

// Contact Form
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const formData = new FormData(contactForm);
  const name = formData.get('name');
  const email = formData.get('email');
  const company = formData.get('company');
  const message = formData.get('message');
  
  // Create WhatsApp message
  let whatsappMessage = `Olá Amanda! Me chamo ${name}.`;
  if (company) {
    whatsappMessage += ` Represento a empresa ${company}.`;
  }
  whatsappMessage += `\n\n${message}`;
  whatsappMessage += `\n\nMeu e-mail: ${email}`;
  
  // Encode message for URL
  const encodedMessage = encodeURIComponent(whatsappMessage);
  const whatsappUrl = `https://wa.me/5511912345678?text=${encodedMessage}`;
  
  // Open WhatsApp
  window.open(whatsappUrl, '_blank');
  
  // Reset form
  contactForm.reset();
  
  // Show success message
  alert('Mensagem preparada! Você será direcionado para o WhatsApp.');
});

// Smooth scrolling for navigation links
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

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe all sections for animations
document.querySelectorAll('section').forEach(section => {
  section.classList.add('fade-in');
  observer.observe(section);
});

// Header scroll effect
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (window.scrollY > 100) {
    header.style.background = 'rgba(137, 98, 160, 0.95)';
    header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.background = 'rgba(137, 98, 160, 0.95)';
    header.style.boxShadow = 'none';
  }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.style.display === 'block') {
    closeModal();
  }
});

// Prevent modal content clicks from closing modal
modalBody.addEventListener('click', (e) => {
  e.stopPropagation();
});

// Loading animation
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '1';
  }, 100);
});

// Portfolio cards hover effect enhancement
portfolioCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.cursor = 'pointer';
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.cursor = 'default';
  });
});

// Add click instruction to portfolio cards
portfolioCards.forEach(card => {
  const instruction = document.createElement('div');
  instruction.style.cssText = `
    position: absolute;
    bottom: 4.5rem;
    left: 50%;
    transform: translateX(-50%);
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.8rem;
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
    white-space: nowrap;
    z-index: 10;
  `;
  
  card.style.position = 'relative';
  card.appendChild(instruction);
  
  card.addEventListener('mouseenter', () => {
    instruction.style.opacity = '1';
  });
  
  card.addEventListener('mouseleave', () => {
    instruction.style.opacity = '0';
  });
});

// ========================================
// SOCIAL GALLERY FUNCTIONALITY
// ========================================

// Supabase configuration from meta tags
const SUPABASE_URL = document.querySelector('meta[name="supabase-url"]')?.content;
const SUPABASE_ANON_KEY = document.querySelector('meta[name="supabase-key"]')?.content;

// Gallery state
let allPosts = [];
let currentFilter = 'all';
let feedSettings = { instagram: null, tiktok: null };

// DOM elements
const galleryLoading = document.getElementById('gallery-loading');
const galleryGrid = document.getElementById('gallery-grid');
const platformTabs = document.querySelectorAll('.platform-tab');
const galleryModal = document.getElementById('gallery-modal');
const galleryModalClose = document.querySelector('.gallery-modal-close');
const galleryModalOverlay = document.querySelector('.gallery-modal-overlay');

// Remove old Instagram config modal functionality
const configModal = document.getElementById('instagram-config-modal');
const configBtn = document.getElementById('config-btn');

if (configBtn && configModal) {
  configBtn.style.display = 'none';
  configModal.style.display = 'none';
}

// Load gallery data
async function loadGalleryData() {
  try {
    // Try to load settings from Supabase
    if (SUPABASE_URL && SUPABASE_ANON_KEY) {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/social_feed_settings?select=*`, {
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
        }
      });

      if (response.ok) {
        const settings = await response.json();
        feedSettings.instagram = settings.find(s => s.platform === 'instagram');
        feedSettings.tiktok = settings.find(s => s.platform === 'tiktok');
      }
    }

    // Load posts based on settings
    let instagramPosts = [];
    let tiktokPosts = [];

    if (feedSettings.instagram?.is_enabled) {
      instagramPosts = await fetchInstagramFeed(feedSettings.instagram.username);
      instagramPosts = instagramPosts.slice(0, feedSettings.instagram.posts_count || 12);
    }

    allPosts = [...instagramPosts, ...tiktokPosts];

    // If no posts loaded, use mock data
    if (allPosts.length === 0) {
      allPosts = generateMockPosts();
    }

    // Update social links with configured URLs
    if (feedSettings.instagram?.profile_url) {
      const instagramLink = document.querySelector('.btn-social.instagram');
      if (instagramLink) instagramLink.href = feedSettings.instagram.profile_url;
    }
    if (feedSettings.tiktok?.profile_url) {
      const tiktokLink = document.querySelector('.btn-social.tiktok');
      if (tiktokLink) tiktokLink.href = feedSettings.tiktok.profile_url;
    }

    renderGallery();
  } catch (error) {
    console.error('Erro ao carregar galeria:', error);
    allPosts = generateMockPosts();
    renderGallery();
  } finally {
    galleryLoading.style.display = 'none';
    galleryGrid.style.display = 'grid';
  }
}

// Fetch Instagram feed using public API
async function fetchInstagramFeed(username) {
  try {
    // Method 1: Try using Instagram's public graph endpoint
    const response = await fetch(`https://www.instagram.com/${username}/?__a=1&__w=1`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch Instagram profile');
    }

    const data = await response.json();
    const edges = data?.user?.edge_owner_to_timeline_media?.edges || [];

    const posts = edges.slice(0, 12).map((edge) => {
      const node = edge.node;
      return {
        id: node.id,
        platform: 'instagram',
        post_id: node.shortcode,
        image_url: node.thumbnail_src || node.display_url || 'https://via.placeholder.com/400',
        caption: node.edge_media_to_caption?.edges?.[0]?.node?.text || '',
        post_url: `https://instagram.com/p/${node.shortcode}/`,
        likes_count: node.edge_liked_by?.count || node.edge_media_preview_like?.count || 0,
        comments_count: node.edge_media_to_comment?.count || 0,
        posted_at: new Date(node.taken_at_timestamp * 1000).toISOString()
      };
    });

    return posts;
  } catch (error) {
    console.error('Error fetching Instagram feed:', error);
    // Return empty array to use mock data as fallback
    return [];
  }
}

// Generate mock posts (Amanda Lima Cantora themed)
function generateMockPosts() {
  return [
    {
      id: '1',
      platform: 'instagram',
      post_id: 'post1',
      image_url: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Novo projeto chegando! Ansiosa para compartilhar com vocês 🎵',
      post_url: 'https://instagram.com/amandalimacantora',
      likes_count: 3250,
      comments_count: 145,
      posted_at: new Date(Date.now() - 86400000).toISOString()
    },
    {
      id: '2',
      platform: 'instagram',
      post_id: 'post2',
      image_url: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Nos bastidores da gravação do novo clipe! 🎬',
      post_url: 'https://instagram.com/amandalimacantora',
      likes_count: 2980,
      comments_count: 98,
      posted_at: new Date(Date.now() - 172800000).toISOString()
    },
    {
      id: '3',
      platform: 'instagram',
      post_id: 'post3',
      image_url: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Show inesquecível! Obrigada pelo carinho de todos ❤️',
      post_url: 'https://instagram.com/amandalimacantora',
      likes_count: 4150,
      comments_count: 201,
      posted_at: new Date(Date.now() - 259200000).toISOString()
    },
    {
      id: '4',
      platform: 'instagram',
      post_id: 'post4',
      image_url: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Parceria incrível! Gravando com artistas maravilhosos 🎤',
      post_url: 'https://instagram.com/amandalimacantora',
      likes_count: 3700,
      comments_count: 156,
      posted_at: new Date(Date.now() - 345600000).toISOString()
    },
    {
      id: '5',
      platform: 'instagram',
      post_id: 'post5',
      image_url: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Ensaio fotográfico para o novo álbum 📸',
      post_url: 'https://instagram.com/amandalimacantora',
      likes_count: 2878,
      comments_count: 87,
      posted_at: new Date(Date.now() - 432000000).toISOString()
    },
    {
      id: '6',
      platform: 'instagram',
      post_id: 'post6',
      image_url: 'https://images.pexels.com/photos/3762851/pexels-photo-3762851.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Preparação vocal antes do show! Sempre cuidando da minha voz 🎶',
      post_url: 'https://instagram.com/amandalimacantora',
      likes_count: 2490,
      comments_count: 92,
      posted_at: new Date(Date.now() - 518400000).toISOString()
    },
    {
      id: '7',
      platform: 'tiktok',
      post_id: 'video1',
      image_url: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Receita rápida e fácil',
      post_url: 'https://tiktok.com/@amandalima/video1',
      likes_count: 5600,
      comments_count: 234,
      views_count: 45000,
      posted_at: new Date(Date.now() - 86400000).toISOString()
    },
    {
      id: '8',
      platform: 'tiktok',
      post_id: 'video2',
      image_url: 'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Compras no supermercado',
      post_url: 'https://tiktok.com/@amandalima/video2',
      likes_count: 4200,
      comments_count: 189,
      views_count: 38000,
      posted_at: new Date(Date.now() - 172800000).toISOString()
    },
    {
      id: '9',
      platform: 'tiktok',
      post_id: 'video3',
      image_url: 'https://images.pexels.com/photos/1381556/pexels-photo-1381556.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Get ready with me',
      post_url: 'https://tiktok.com/@amandalima/video3',
      likes_count: 8900,
      comments_count: 412,
      views_count: 67000,
      posted_at: new Date(Date.now() - 259200000).toISOString()
    },
    {
      id: '10',
      platform: 'tiktok',
      post_id: 'video4',
      image_url: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Minha rotina de cuidados',
      post_url: 'https://tiktok.com/@amandalima/video4',
      likes_count: 3400,
      comments_count: 156,
      views_count: 29000,
      posted_at: new Date(Date.now() - 345600000).toISOString()
    },
    {
      id: '11',
      platform: 'tiktok',
      post_id: 'video5',
      image_url: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Dica de culinária',
      post_url: 'https://tiktok.com/@amandalima/video5',
      likes_count: 6700,
      comments_count: 298,
      views_count: 54000,
      posted_at: new Date(Date.now() - 432000000).toISOString()
    },
    {
      id: '12',
      platform: 'tiktok',
      post_id: 'video6',
      image_url: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Outfit of the day',
      post_url: 'https://tiktok.com/@amandalima/video6',
      likes_count: 5200,
      comments_count: 223,
      views_count: 41000,
      posted_at: new Date(Date.now() - 518400000).toISOString()
    }
  ];
}

// Render gallery
function renderGallery() {
  const filteredPosts = allPosts.filter(post => {
    if (currentFilter === 'all') return true;
    return post.platform === currentFilter;
  });

  galleryGrid.innerHTML = filteredPosts.map(post => `
    <div class="gallery-item" data-post-id="${post.id}" data-platform="${post.platform}">
      <img
        src="${post.image_url}"
        alt="${post.caption || 'Post'}"
        class="gallery-item-image"
        loading="lazy"
      />
      <div class="gallery-item-overlay">
        <span class="gallery-item-platform ${post.platform}">
          <i class="fab fa-${post.platform}"></i>
          ${post.platform === 'instagram' ? 'Instagram' : 'TikTok'}
        </span>
        ${post.caption ? `<p class="gallery-item-caption">${post.caption}</p>` : ''}
        <div class="gallery-item-stats">
          <span class="stat">
            <i class="fas fa-heart"></i>
            ${formatNumber(post.likes_count)}
          </span>
          <span class="stat">
            <i class="fas fa-comment"></i>
            ${formatNumber(post.comments_count)}
          </span>
          ${post.views_count ? `
            <span class="stat">
              <i class="fas fa-eye"></i>
              ${formatNumber(post.views_count)}
            </span>
          ` : ''}
        </div>
      </div>
    </div>
  `).join('');

  // Add click listeners
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const postId = item.dataset.postId;
      openGalleryModal(postId);
    });
  });
}

// Format numbers (1000 -> 1K)
function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

// Open gallery modal
function openGalleryModal(postId) {
  const post = allPosts.find(p => p.id === postId);
  if (!post) return;

  // Update modal content
  document.getElementById('modal-post-image').src = post.image_url;
  document.getElementById('modal-post-image').alt = post.caption || 'Post';

  const platformBadge = document.querySelector('.modal-platform-badge');
  platformBadge.innerHTML = `
    <i class="fab fa-${post.platform}"></i>
    <span id="modal-platform-name">${post.platform === 'instagram' ? 'Instagram' : 'TikTok'}</span>
  `;

  document.getElementById('modal-post-date').textContent = formatDate(post.posted_at);
  document.getElementById('modal-post-caption').textContent = post.caption || '';
  document.getElementById('modal-likes').textContent = formatNumber(post.likes_count);
  document.getElementById('modal-comments').textContent = formatNumber(post.comments_count);

  const viewsContainer = document.getElementById('modal-views-container');
  if (post.views_count) {
    viewsContainer.style.display = 'flex';
    document.getElementById('modal-views').textContent = formatNumber(post.views_count);
  } else {
    viewsContainer.style.display = 'none';
  }

  document.getElementById('modal-view-original').href = post.post_url;

  // Show modal
  galleryModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// Close gallery modal
function closeGalleryModal() {
  galleryModal.classList.remove('active');
  document.body.style.overflow = 'auto';
}

// Format date
function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 1) return 'Há 1 dia';
  if (diffDays < 7) return `Há ${diffDays} dias`;
  if (diffDays < 30) return `Há ${Math.floor(diffDays / 7)} semanas`;

  return date.toLocaleDateString('pt-BR');
}

// Platform tabs
platformTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    platformTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    currentFilter = tab.dataset.platform;
    renderGallery();
  });
});

// Modal close events
galleryModalClose.addEventListener('click', closeGalleryModal);
galleryModalOverlay.addEventListener('click', closeGalleryModal);

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && galleryModal.classList.contains('active')) {
    closeGalleryModal();
  }
});

// Initialize gallery on page load
if (document.getElementById('galeria')) {
  loadGalleryData();
}

// ========================================
// ABOUT SECTION FUNCTIONALITY
// ========================================

async function loadAboutSection() {
  try {
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      console.warn('Supabase credentials not available');
      loadDefaultAboutPhoto();
      return;
    }

    const response = await fetch(`${SUPABASE_URL}/rest/v1/about_section?select=*&limit=1`, {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
      }
    });

    if (response.ok) {
      const data = await response.json();
      if (data.length > 0) {
        const aboutData = data[0];

        if (aboutData.profile_photo_url || aboutData.background_image_url) {
          const photoUrl = aboutData.profile_photo_url || aboutData.background_image_url;
          setAboutBackgroundPhoto(photoUrl);

          if (aboutData.face_detection_enabled) {
            await detectFaceAndHighlight(photoUrl, aboutData.highlight_color || '#a82b83');
          }
        } else {
          loadDefaultAboutPhoto();
        }

        if (aboutData.main_text) {
          const mainTextEl = document.getElementById('about-main-text');
          if (mainTextEl) mainTextEl.textContent = aboutData.main_text;
        }

        if (aboutData.work_style_text) {
          const workTextEl = document.getElementById('about-work-text');
          if (workTextEl) workTextEl.textContent = aboutData.work_style_text;
        }
      } else {
        loadDefaultAboutPhoto();
      }
    } else {
      loadDefaultAboutPhoto();
    }
  } catch (error) {
    console.error('Erro ao carregar seção sobre:', error);
    loadDefaultAboutPhoto();
  }
}

function setAboutBackgroundPhoto(photoUrl) {
  const bgImage = document.getElementById('about-bg-image');
  if (bgImage) {
    bgImage.src = photoUrl;
    bgImage.onerror = () => {
      loadDefaultAboutPhoto();
    };
  }
}

function loadDefaultAboutPhoto() {
  const bgImage = document.getElementById('about-bg-image');
  if (bgImage) {
    bgImage.src = 'src/img.jpeg';
  }
}

async function detectFaceAndHighlight(photoUrl, highlightColor) {
  try {
    const canvas = document.getElementById('face-detection-canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.crossOrigin = 'anonymous';
    img.onload = async () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      try {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/face-api.js@0.22.2/dist/face-api.min.js';
        document.head.appendChild(script);

        script.onload = async () => {
          await faceapi.nets.tinyFaceDetector.load('https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model/');
          const detections = await faceapi.detectAllFaces(img, new faceapi.TinyFaceDetectorOptions());

          if (detections && detections.length > 0) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = highlightColor;
            ctx.lineWidth = 4;
            ctx.globalAlpha = 0.7;

            detections.forEach(detection => {
              const { x, y, width, height } = detection.box;
              const radius = Math.max(width, height) / 2;

              ctx.beginPath();
              ctx.ellipse(x + width / 2, y + height / 2, radius, radius * 1.1, 0, 0, Math.PI * 2);
              ctx.stroke();
            });

            ctx.globalAlpha = 1;
          }
        };

        script.onerror = () => {
          console.warn('Face-API library não disponível');
        };
      } catch (error) {
        console.warn('Detecção facial não disponível:', error);
      }
    };

    img.onerror = () => {
      console.warn('Falha ao carregar imagem para detecção facial');
    };

    img.src = photoUrl;
  } catch (error) {
    console.warn('Erro na detecção facial:', error);
  }
}

// Initialize about section on page load
if (document.getElementById('sobre')) {
  loadAboutSection();
}