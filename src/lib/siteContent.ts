export const siteContent = {
  meta: {
    title: "Ray Trends - Shop What's Trending",
    description: "Discover trending products across fashion, tech, and lifestyle — then place your order via WhatsApp or in-app chat. No forms, no friction, just tap and go.",
  },
  
  hero: {
    badge: "Now on iOS & Android",
    headline: {
      main: "Shop what's trending.",
      gradient: "Order through chat."
    },
    subtext: "Discover trending products across fashion, tech, and lifestyle — then place your order via WhatsApp or in-app chat. No forms, no friction, just tap and go.",
    cta: {
      primary: "Download on iOS",
      secondary: "Get it on Android"
    },
    trustIndicator: "10,000+ orders placed"
  },

  howItWorks: {
    overline: "How it works",
    heading: "Three steps to effortless shopping",
    steps: [
      {
        number: "01",
        icon: "TrendingUp",
        title: "Discover trending products",
        description: "Scroll through a curated feed of what's hot right now — from streetwear to smart home tech."
      },
      {
        number: "02",
        icon: "MessageCircle",
        title: "Order through chat",
        description: "Tap 'Order Now' and complete your purchase via WhatsApp or in-app chat. No checkout forms, no hassle."
      },
      {
        number: "03",
        icon: "Package",
        title: "Get it delivered",
        description: "Your order is confirmed instantly. Track delivery updates right in the chat thread."
      }
    ]
  },

  featuredProducts: {
    overline: "Trending now",
    heading: "Products people are ordering right now",
    products: [
      {
        id: 1,
        name: "Minimalist Leather Backpack",
        category: "Fashion",
        price: "$89",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 2,
        name: "Wireless Noise-Canceling Headphones",
        category: "Tech",
        price: "$199",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 3,
        name: "Smart LED Desk Lamp",
        category: "Home",
        price: "$45",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 4,
        name: "Vintage Oversized Sunglasses",
        category: "Fashion",
        price: "$65",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 5,
        name: "Portable Bluetooth Speaker",
        category: "Tech",
        price: "$79",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 6,
        name: "Ceramic Plant Pot Set",
        category: "Home",
        price: "$35",
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 7,
        name: "Premium Yoga Mat",
        category: "Fitness",
        price: "$55",
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 8,
        name: "Stainless Steel Water Bottle",
        category: "Lifestyle",
        price: "$29",
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 9,
        name: "Wireless Phone Charger",
        category: "Tech",
        price: "$39",
        image: "https://images.unsplash.com/photo-1591290619762-c588f0e75ac7?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },

  appShowcase: {
    overline: "The app experience",
    heading: "Browse, chat, buy — all in one place",
    description: "Our app brings together product discovery and instant ordering. Scroll through trending items, tap to inquire, and complete your purchase without ever leaving the chat. It's shopping reimagined for the mobile generation.",
    features: [
      {
        title: "Curated daily feed",
        description: "New trending products added every day, tailored to your interests"
      },
      {
        title: "Instant chat checkout",
        description: "No forms or account required — just message and order"
      },
      {
        title: "Real-time order tracking",
        description: "Follow your delivery status right in the conversation"
      }
    ]
  },

  socialProof: {
    overline: "Trusted by thousands",
    heading: "What our shoppers are saying",
    stats: [
      {
        number: "10,000+",
        label: "Orders Placed"
      },
      {
        number: "4.9/5",
        label: "Average Rating"
      },
      {
        number: "95%",
        label: "Repeat Customers"
      }
    ],
    testimonials: [
      {
        quote: "Easiest shopping experience ever. I just send a message and my order arrives. No more filling out forms!",
        author: "Sarah L.",
        role: "Verified Buyer"
      },
      {
        quote: "The product selection is always on point. I've found so many unique items I wouldn't have discovered elsewhere.",
        author: "Michael T.",
        role: "Verified Buyer"
      },
      {
        quote: "Love how fast the whole process is. From browsing to checkout, everything happens in chat. Revolutionary!",
        author: "Priya K.",
        role: "Verified Buyer"
      }
    ]
  },

  downloadCTA: {
    overline: "Ready to start shopping?",
    heading: "Download Ray Trends now",
    subtext: "Join thousands of shoppers discovering and ordering trending products through chat. Available on iOS and Android.",
    cta: {
      ios: "Download on iOS",
      android: "Get it on Android"
    }
  },

  footer: {
    tagline: "Shop what's trending. Order through chat.",
    contact: {
      whatsapp: "+1 (555) 123-4567",
      email: "hello@raytrends.com"
    },
    social: {
      instagram: "https://instagram.com/raytrends",
      twitter: "https://twitter.com/raytrends",
      facebook: "https://facebook.com/raytrends"
    },
    copyright: "© 2024 Ray Trends. All rights reserved."
  }
} as const;

export type SiteContent = typeof siteContent;
