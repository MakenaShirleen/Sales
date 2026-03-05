// src/context/ShopContext.jsx
import React, { createContext, useState, useContext, useEffect, useCallback, useRef } from 'react';
import { useToast } from './ToastContext';

const ShopContext = createContext();

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};

export const ShopProvider = ({ children }) => {
  const { showToast } = useToast();
  const lastAction = useRef({ type: '', id: null, timestamp: 0 });
  
  // Track current center
  const [currentCenter, setCurrentCenter] = useState(null);
  
  // Products organized by center
  const [centerProducts, setCenterProducts] = useState(() => {
    const saved = localStorage.getItem('centerProducts');
    return saved ? JSON.parse(saved) : {
      1: [ // IToHM
        {
          id: 101,
          name: 'Chef\'s Knife Set',
          category: 'Kitchenware',
          price: 2500,
          oldPrice: 3000,
          rating: 4.8,
          reviews: 45,
          image: '/images/products/knife-set.jpg',
          description: 'Professional 5-piece chef knife set',
          stock: 15,
          sku: 'KT-001',
          featured: true
        },
        {
          id: 102,
          name: 'Hospitality Uniform',
          category: 'Apparel',
          price: 1800,
          oldPrice: 2200,
          rating: 4.6,
          reviews: 32,
          image: '/images/products/uniform.jpg',
          description: 'Professional chef coat and pants',
          stock: 28,
          sku: 'AP-002',
          featured: true
        },
        {
          id: 103,
          name: 'Tourism Guide Book',
          category: 'Books',
          price: 450,
          rating: 4.5,
          reviews: 67,
          image: '/images/products/tourism-book.jpg',
          description: 'Complete guide to Kenyan tourism',
          stock: 42,
          sku: 'BK-003',
          featured: false
        }
      ],
      2: [ // Farm
        {
          id: 201,
          name: 'Fresh Milk (1L)',
          category: 'Dairy',
          price: 80,
          rating: 4.9,
          reviews: 156,
          image: '/images/products/milk.jpg',
          description: 'Fresh farm milk, pasteurized',
          stock: 89,
          sku: 'FR-001',
          featured: true
        },
        {
          id: 202,
          name: 'Organic Honey (500g)',
          category: 'Honey',
          price: 450,
          oldPrice: 500,
          rating: 4.8,
          reviews: 98,
          image: '/images/products/honey.jpg',
          description: 'Pure organic honey from university hives',
          stock: 34,
          sku: 'FR-002',
          featured: true
        },
        {
          id: 203,
          name: 'Vegetable Pack',
          category: 'Fresh Produce',
          price: 150,
          rating: 4.7,
          reviews: 112,
          image: '/images/products/vegetables.jpg',
          description: 'Mixed fresh vegetables from the farm',
          stock: 45,
          sku: 'FR-003',
          featured: true
        },
        {
          id: 204,
          name: 'Free-Range Eggs (tray)',
          category: 'Dairy',
          price: 280,
          rating: 4.9,
          reviews: 203,
          image: '/images/products/eggs.jpg',
          description: 'Tray of 30 free-range eggs',
          stock: 56,
          sku: 'FR-004',
          featured: true
        }
      ],
      3: [ // SDC
        {
          id: 301,
          name: 'Programming USB Bundle',
          category: 'Electronics',
          price: 850,
          oldPrice: 1000,
          rating: 4.8,
          reviews: 89,
          image: '/images/products/usb-bundle.jpg',
          description: '32GB USB with programming tools and resources',
          stock: 42,
          sku: 'SD-001',
          featured: true
        },
        {
          id: 302,
          name: 'SDC Hoodie',
          category: 'Merchandise',
          price: 1500,
          oldPrice: 1800,
          rating: 4.9,
          reviews: 156,
          image: '/images/products/sdc-hoodie.jpg',
          description: 'Official Software Development Centre hoodie',
          stock: 28,
          sku: 'SD-002',
          featured: true
        },
        {
          id: 303,
          name: 'JavaScript: The Definitive Guide',
          category: 'Books',
          price: 1200,
          rating: 4.7,
          reviews: 67,
          image: '/images/products/js-book.jpg',
          description: 'Comprehensive JavaScript programming book',
          stock: 23,
          sku: 'SD-003',
          featured: true
        },
        {
          id: 304,
          name: 'Raspberry Pi Starter Kit',
          category: 'Electronics',
          price: 4500,
          oldPrice: 5200,
          rating: 4.9,
          reviews: 34,
          image: '/images/products/raspberry-pi.jpg',
          description: 'Complete Raspberry Pi 4 starter kit',
          stock: 12,
          sku: 'SD-004',
          featured: true
        }
      ],
      4: [ // DeKUT Sales Outlet
        {
          id: 401,
          name: 'University Notebook',
          category: 'Stationery',
          price: 120,
          oldPrice: 150,
          rating: 4.7,
          reviews: 234,
          image: '/images/products/notebook.jpg',
          description: 'DeKUT branded spiral notebook',
          stock: 156,
          sku: 'OU-001',
          featured: true
        },
        {
          id: 402,
          name: 'DeKUT Crest Hoodie',
          category: 'Branded Items',
          price: 1800,
          oldPrice: 2200,
          rating: 4.9,
          reviews: 189,
          image: '/images/products/crest-hoodie.jpg',
          description: 'University crest embroidered hoodie',
          stock: 45,
          sku: 'OU-002',
          featured: true
        },
        {
          id: 403,
          name: 'Snack Combo',
          category: 'Snacks',
          price: 150,
          rating: 4.5,
          reviews: 312,
          image: '/images/products/snack-combo.jpg',
          description: 'Chips, chocolate, and drink combo',
          stock: 89,
          sku: 'OU-003',
          featured: true
        },
        {
          id: 404,
          name: 'DeKUT Water Bottle',
          category: 'Branded Items',
          price: 350,
          rating: 4.6,
          reviews: 167,
          image: '/images/products/bottle.jpg',
          description: 'Stainless steel branded water bottle',
          stock: 78,
          sku: 'OU-004',
          featured: true
        },
        {
          id: 405,
          name: 'Pen Set',
          category: 'Stationery',
          price: 80,
          rating: 4.4,
          reviews: 203,
          image: '/images/products/pens.jpg',
          description: 'Set of 5 DeKUT branded pens',
          stock: 234,
          sku: 'OU-005',
          featured: false
        }
      ]
    };
  });

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
  const [sortBy, setSortBy] = useState('featured');

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('centerProducts', JSON.stringify(centerProducts));
  }, [centerProducts]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Get current center's products
  const currentProducts = currentCenter ? centerProducts[currentCenter.id] || [] : [];

  // Check for duplicate actions
  const isDuplicateAction = (type, id) => {
    const now = Date.now();
    const last = lastAction.current;
    
    if (last.type === type && last.id === id && now - last.timestamp < 500) {
      return true;
    }
    
    lastAction.current = { type, id, timestamp: now };
    return false;
  };

  // Admin functions to manage products
  const addProduct = useCallback((centerId, productData) => {
    if (!centerId) {
      showToast('Please select a center', 'error');
      return;
    }

    setCenterProducts(prev => ({
      ...prev,
      [centerId]: [...(prev[centerId] || []), { 
        id: Date.now(),
        ...productData,
        rating: 4.0,
        reviews: 0,
        featured: false
      }]
    }));
    showToast('Product added successfully', 'success');
  }, [showToast]);

  const updateProduct = useCallback((centerId, productId, updatedData) => {
    setCenterProducts(prev => ({
      ...prev,
      [centerId]: prev[centerId].map(product =>
        product.id === productId ? { ...product, ...updatedData } : product
      )
    }));
    showToast('Product updated successfully', 'success');
  }, [showToast]);

  const deleteProduct = useCallback((centerId, productId) => {
    setCenterProducts(prev => ({
      ...prev,
      [centerId]: prev[centerId].filter(product => product.id !== productId)
    }));
    showToast('Product deleted', 'warning');
  }, [showToast]);

  const updateStock = useCallback((centerId, productId, newStock) => {
    setCenterProducts(prev => ({
      ...prev,
      [centerId]: prev[centerId].map(product =>
        product.id === productId ? { ...product, stock: newStock } : product
      )
    }));
    showToast('Stock updated', 'success');
  }, [showToast]);

  // Add to cart function with center validation
  const addToCart = useCallback((productId, quantity = 1) => {
    if (!currentCenter) {
      showToast('Please select a center first', 'warning');
      return;
    }

    if (isDuplicateAction('addToCart', `${productId}-${quantity}`)) {
      console.log('Prevented duplicate addToCart call');
      return;
    }

    const product = currentProducts.find(p => p.id === productId);
    if (!product) return;

    if (product.stock < quantity) {
      showToast(`Sorry, only ${product.stock} units available`, 'error');
      return;
    }

    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === productId);
      
      if (existingItem) {
        if (product.stock < existingItem.quantity + quantity) {
          showToast(`Sorry, only ${product.stock - existingItem.quantity} more units available`, 'warning');
          return prevCart;
        }
        
        showToast(`Updated ${product.name} quantity in cart`, 'success');
        
        return prevCart.map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      
      showToast(`${product.name} added to cart!`, 'success');
      
      return [...prevCart, { 
        ...product, 
        quantity,
        centerId: currentCenter.id,
        centerName: currentCenter.name 
      }];
    });
  }, [currentCenter, currentProducts, showToast]);

  // Remove from cart
  const removeFromCart = useCallback((productId) => {
    if (isDuplicateAction('removeFromCart', productId)) {
      return;
    }

    const product = cart.find(item => item.id === productId);
    if (product) {
      showToast(`${product.name} removed from cart`, 'warning');
    }
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  }, [cart, showToast]);

  // Update cart item quantity
  const updateQuantity = useCallback((productId, newQuantity) => {
    if (isDuplicateAction('updateQuantity', `${productId}-${newQuantity}`)) {
      return;
    }

    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }

    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  }, [removeFromCart]);

  // Clear cart
  const clearCart = useCallback(() => {
    if (isDuplicateAction('clearCart', 'all')) {
      return;
    }
    
    setCart([]);
    showToast('Cart cleared', 'warning');
  }, [showToast]);

  // Add to wishlist
  const addToWishlist = useCallback((productId) => {
    if (isDuplicateAction('addToWishlist', productId)) {
      return;
    }

    // Find product across all centers
    let product = null;
    for (const centerId in centerProducts) {
      product = centerProducts[centerId].find(p => p.id === productId);
      if (product) break;
    }

    if (!product) return;

    setWishlist(prev => {
      if (prev.some(item => item.id === productId)) {
        showToast(`${product.name} removed from wishlist`, 'warning');
        return prev.filter(item => item.id !== productId);
      }
      showToast(`${product.name} added to wishlist`, 'success');
      return [...prev, product];
    });
  }, [centerProducts, showToast]);

  // Check if in wishlist
  const isInWishlist = useCallback((productId) => {
    return wishlist.some(item => item.id === productId);
  }, [wishlist]);

  // Filter and sort products for current center
  const categories = currentCenter ? ['All', ...new Set(currentProducts.map(p => p.category))] : ['All'];

  const filteredProducts = currentProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesPrice = product.price >= priceRange.min && product.price <= priceRange.max;
    
    return matchesSearch && matchesCategory && matchesPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch(sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return (b.rating || 0) - (a.rating || 0);
      case 'newest':
        return b.id - a.id;
      default:
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    }
  });

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const value = {
    // Center management
    currentCenter,
    setCurrentCenter,
    currentProducts: sortedProducts,
    
    // Product management
    allProducts: centerProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    updateStock,
    
    // Cart
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    cartCount,
    
    // Wishlist
    wishlist,
    addToWishlist,
    isInWishlist,
    
    // Filters
    categories,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    sortBy,
    setSortBy
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};
