
import { Group, Gift, User, Friend, GiftHistoryItem, FeedActivity, AvatarFrame } from './types';

// --- GAMIFICATION: AVATAR FRAMES ---
export const AVATAR_FRAMES: AvatarFrame[] = [
    { id: 'none', name: 'Básico', borderClass: 'border-4 border-white dark:border-slate-800', minLevel: 0 },
    { id: 'bronze', name: 'Bronce', borderClass: 'border-4 border-orange-700 shadow-md', icon: 'military_tech', minLevel: 2 },
    { id: 'silver', name: 'Plata', borderClass: 'border-4 border-slate-300 shadow-lg shadow-slate-300/50', icon: 'military_tech', minLevel: 5 },
    { id: 'gold', name: 'Oro', borderClass: 'border-4 border-yellow-400 shadow-lg shadow-yellow-400/50', icon: 'workspace_premium', minLevel: 10 },
    { id: 'neon', name: 'Cyber', borderClass: 'border-4 border-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 p-0.5', icon: 'bolt', minLevel: 15 },
    { id: 'nature', name: 'Bosque', borderClass: 'border-4 border-emerald-500 shadow-lg shadow-emerald-500/40 ring-2 ring-emerald-200', icon: 'eco', minLevel: 20 },
    { id: 'king', name: 'Realeza', borderClass: 'border-4 border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.8)]', icon: 'crown', minLevel: 30 },
];

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Alex Rivera',
  // Stable avatar URL
  avatar: 'https://i.pravatar.cc/150?u=alex_rivera_v2', 
  points: 1250,
  level: 12,
  frameId: 'gold', // User has Gold Frame equipped
  interests: {
    colors: ['Azul Marino', 'Negro Mate', 'Plateado'],
    games: ['Zelda: TOTK', 'Elden Ring', 'FIFA 24'],
    movies: ['Sci-Fi', 'Thriller Psicológico', 'Christopher Nolan'],
    books: ['Ciencia Ficción', 'Desarrollo Personal'],
    hobbies: ['Fotografía', 'Running', 'Cocina Italiana'],
    brands: ['Nike', 'Apple', 'Sony', 'Zara']
  },
  sizes: [
      { id: 's1', label: 'Camiseta', value: 'M', icon: 'checkroom' },
      { id: 's2', label: 'Pantalón', value: '32', icon: 'styler' },
      { id: 's3', label: 'Calzado', value: '42', icon: 'footprint' },
      { id: 's4', label: 'Anillo', value: '14', icon: 'diamond' }
  ]
};

// --- SOCIAL FEED MOCK DATA ---
export const MOCK_FEED: FeedActivity[] = [
    {
        id: 'feed_1',
        userId: 'f1',
        userName: 'Ana Martínez',
        userAvatar: 'https://i.pravatar.cc/150?u=ana_martinez',
        userFrameId: 'neon',
        type: 'add_gift',
        content: 'ha añadido "Cámara Instantánea" a su lista de deseos.',
        extraData: { image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=300' },
        time: 'Hace 20 min',
        likes: 4,
        hasLiked: false
    },
    {
        id: 'feed_2',
        userId: 'f2',
        userName: 'Carlos Ruiz',
        userAvatar: 'https://i.pravatar.cc/150?u=carlos_ruiz',
        userFrameId: 'silver',
        type: 'level_up',
        content: 'ha alcanzado el Nivel 5: "Organizador Junior".',
        extraData: { level: 5, badgeIcon: 'verified' },
        time: 'Hace 1h',
        likes: 12,
        hasLiked: true
    },
    {
        id: 'feed_3',
        userId: 'f5',
        userName: 'Sofía L.',
        userAvatar: 'https://i.pravatar.cc/150?u=sofia_l',
        userFrameId: 'none',
        type: 'upload_photo',
        content: 'subió 3 fotos nuevas al recuerdo "Cena de Empresa".',
        extraData: { image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=400' },
        time: 'Hace 3h',
        likes: 8,
        hasLiked: false
    }
];

export const MOCK_GIFT_HISTORY: GiftHistoryItem[] = [
    { id: 'gh1', giftName: 'Cámara Instax Mini', price: 79.99, date: '15 Oct 2023', type: 'received', personName: 'Clara M.', personAvatar: 'https://i.pravatar.cc/150?u=clara', image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=300', eventName: 'Cumpleaños' },
    { id: 'gh2', giftName: 'Libro Ed. Coleccionista', price: 45.00, date: '20 Sep 2023', type: 'given', personName: 'Javier S.', personAvatar: 'https://i.pravatar.cc/150?u=javi', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=300', eventName: 'Aniversario' },
    { id: 'gh3', giftName: 'Auriculares Sony', price: 120.00, date: '12 Ago 2023', type: 'received', personName: 'Sofía L.', personAvatar: 'https://i.pravatar.cc/150?u=sofia_l', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=300', eventName: 'Amigo Invisible' },
    { id: 'gh4', giftName: 'Set de Vinos', price: 35.50, date: '05 Jul 2023', type: 'given', personName: 'Carlos R.', personAvatar: 'https://i.pravatar.cc/150?u=carlos', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=300', eventName: 'Cena Empresa' },
    { id: 'gh5', giftName: 'Reloj Vintage', price: 150.00, date: '14 Feb 2023', type: 'given', personName: 'Ana M.', personAvatar: 'https://i.pravatar.cc/150?u=ana_m', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=300', eventName: 'San Valentín' },
    { id: 'gh6', giftName: 'Zapatillas Running', price: 90.00, date: '10 Ene 2023', type: 'received', personName: 'David P.', personAvatar: 'https://i.pravatar.cc/150?u=david', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=300', eventName: 'Reyes' },
];

export const ACHIEVEMENTS_DATA = [
    { id: 1, title: 'Maestro del Secreto', desc: 'Organiza 5 amigos invisibles.', icon: 'visibility_off', color: 'text-purple-400', border: 'border-purple-500', shadow: 'shadow-purple-500/50', unlocked: true, progress: 5, total: 5, reward: '100 Pts' },
    { id: 2, title: 'Alma Generosa', desc: 'Gasta más de 500€ en regalos.', icon: 'volunteer_activism', color: 'text-pink-400', border: 'border-pink-500', shadow: 'shadow-pink-500/50', unlocked: true, progress: 650, total: 500, reward: 'Badge VIP' },
    { id: 3, title: 'El Puntual', desc: 'Entrega todos tus regalos a tiempo.', icon: 'schedule', color: 'text-amber-400', border: 'border-amber-500', shadow: 'shadow-amber-500/50', unlocked: true, progress: 10, total: 10, reward: '50 Pts' },
    { id: 4, title: 'Rey de los Deseos', desc: 'Cumple 10 deseos de listas.', icon: 'auto_awesome', color: 'text-cyan-400', border: 'border-cyan-500', shadow: 'shadow-cyan-500/50', unlocked: false, progress: 7, total: 10, reward: '200 Pts' },
    { id: 5, title: 'Socialité', desc: 'Únete a 20 grupos diferentes.', icon: 'groups', color: 'text-emerald-400', border: 'border-emerald-500', shadow: 'shadow-emerald-500/50', unlocked: false, progress: 12, total: 20, reward: '150 Pts' },
    { id: 6, title: 'Detective', desc: 'Escanea 50 productos.', icon: 'qr_code_scanner', color: 'text-red-400', border: 'border-red-500', shadow: 'shadow-red-500/50', unlocked: false, progress: 5, total: 50, reward: 'Tool Pro' },
    { id: 7, title: 'Influencer', desc: 'Invita a 10 amigos a la app.', icon: 'share', color: 'text-indigo-400', border: 'border-indigo-500', shadow: 'shadow-indigo-500/50', unlocked: false, progress: 3, total: 10, reward: '300 Pts' },
    { id: 8, title: 'Fotógrafo', desc: 'Sube 100 fotos a recuerdos.', icon: 'photo_camera', color: 'text-teal-400', border: 'border-teal-500', shadow: 'shadow-teal-500/50', unlocked: false, progress: 24, total: 100, reward: 'Filtros Pro' },
];

export const MOCK_FRIENDS: Friend[] = [
  {
    id: 'f1',
    name: 'Ana Martínez',
    username: '@ana_m',
    avatar: 'https://i.pravatar.cc/150?u=ana_martinez',
    status: 'online',
    mutualGroups: 3,
    friendshipLevel: 85,
    requestStatus: 'accepted',
    birthday: '14 Feb',
    frameId: 'neon', // Friend Frame
    interests: {
        colors: ['Rosa Pastel', 'Dorado', 'Blanco'],
        games: ['Animal Crossing', 'Mario Kart', 'Sims 4'],
        movies: ['Comedia Romántica', 'Disney', 'Harry Potter'],
        books: ['Novela Histórica', 'Fantasía'],
        hobbies: ['Yoga', 'Acuarela', 'Viajar'],
        brands: ['Zara', 'Nintendo', 'Fujifilm']
    },
    sizes: [
        { id: 's1', label: 'Camiseta', value: 'S', icon: 'checkroom' },
        { id: 's2', label: 'Calzado', value: '38', icon: 'footprint' }
    ]
  },
  {
    id: 'f2',
    name: 'Carlos Ruiz',
    username: '@charlie_r',
    avatar: 'https://i.pravatar.cc/150?u=carlos_ruiz',
    status: 'offline',
    mutualGroups: 1,
    friendshipLevel: 40,
    requestStatus: 'accepted',
    birthday: '22 Mar',
    frameId: 'silver', // Friend Frame
    interests: {
        colors: ['Rojo', 'Negro'],
        games: ['Call of Duty', 'Valorant'],
        movies: ['Acción', 'Marvel'],
        books: ['Biografías'],
        hobbies: ['Fútbol', 'Gimnasio', 'Coches'],
        brands: ['Nike', 'PlayStation', 'BMW']
    },
    sizes: [
        { id: 's1', label: 'Camiseta', value: 'L', icon: 'checkroom' },
        { id: 's2', label: 'Pantalón', value: '42', icon: 'styler' },
        { id: 's3', label: 'Calzado', value: '43', icon: 'footprint' }
    ]
  },
  {
    id: 'f3',
    name: 'Laura Gómez',
    username: '@laura_g',
    avatar: 'https://i.pravatar.cc/150?u=laura_gomez',
    status: 'online',
    mutualGroups: 2,
    friendshipLevel: 65,
    requestStatus: 'accepted',
    birthday: '05 Nov',
    frameId: 'none',
    interests: {
        colors: ['Verde Menta', 'Lila'],
        games: ['Stardew Valley', 'Minecraft'],
        movies: ['Documentales', 'Indie'],
        books: ['Poesía', 'Autoayuda'],
        hobbies: ['Jardinería', 'Cerámica', 'Senderismo'],
        brands: ['Patagonia', 'Kindle']
    },
    sizes: []
  },
  {
    id: 'f4',
    name: 'David P.',
    username: '@david_dev',
    avatar: 'https://i.pravatar.cc/150?u=david_p',
    status: 'busy',
    mutualGroups: 0,
    friendshipLevel: 20,
    requestStatus: 'accepted',
    birthday: '30 Ene',
    frameId: 'bronze',
    interests: {
        colors: ['Gris', 'Azul'],
        games: ['League of Legends'],
        movies: ['Terror'],
        books: ['Misterio'],
        hobbies: ['Programación', 'Ajedrez'],
        brands: ['Logitech', 'Razer']
    },
    sizes: [
        { id: 's1', label: 'Sudadera', value: 'XL', icon: 'checkroom' }
    ]
  },
  {
    id: 'f5',
    name: 'Sofía L.',
    username: '@sofi_l',
    avatar: 'https://i.pravatar.cc/150?u=sofia_l',
    status: 'offline',
    mutualGroups: 5,
    friendshipLevel: 95,
    requestStatus: 'accepted',
    birthday: '12 Ago',
    frameId: 'none',
    interests: {
        colors: ['Naranja', 'Amarillo'],
        games: ['Just Dance'],
        movies: ['Musicales'],
        books: ['Recetarios'],
        hobbies: ['Cocina', 'Bailar', 'TikTok'],
        brands: ['KitchenAid', 'Spotify']
    },
    sizes: [
        { id: 's1', label: 'Anillo', value: '10', icon: 'diamond' }
    ]
  }
];

export const MOCK_GROUPS: Group[] = [
  {
    id: 'g1',
    name: 'Cumple de Maria',
    type: 'birthday',
    date: '12 Oct',
    members: 8,
    image: 'https://images.unsplash.com/photo-1530103862676-de3c9a59af57?auto=format&fit=crop&q=80&w=500',
    role: 'participant',
    location: 'Casa de Maria',
    budget: '100',
    participants: [
        { id: 'f1', name: 'Ana Martínez', avatar: 'https://i.pravatar.cc/150?u=ana_martinez', role: 'admin', status: 'accepted' },
        { id: 'u1', name: 'Alex Rivera', avatar: 'https://i.pravatar.cc/150?u=alex_rivera_v2', role: 'member', status: 'accepted' },
        { id: 'f3', name: 'Laura Gómez', avatar: 'https://i.pravatar.cc/150?u=laura_gomez', role: 'member', status: 'pending' }
    ],
    expenses: [
        { id: 'e1', title: 'Pastel y Velas', amount: 35.50, date: '10 Oct', paidBy: 'Ana Martínez', receiptImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=300' },
        { id: 'e2', title: 'Decoración', amount: 20.00, date: '11 Oct', paidBy: 'Alex Rivera' }
    ],
    chatHistory: [
        { id: 1, text: '¡Hola a todos! ¿Qué os parece la fecha?', sender: 'Ana Martínez', avatar: 'https://i.pravatar.cc/150?u=ana_martinez', isMe: false, time: '10:00', type: 'text' },
        { id: 2, text: 'A mí me viene genial.', sender: 'Carlos Ruiz', avatar: 'https://i.pravatar.cc/150?u=carlos_ruiz', isMe: false, time: '10:05', type: 'text' },
        { id: 3, text: 'Yo llevaré la bebida 🥤', isMe: true, sender: 'Alex Rivera', avatar: 'https://i.pravatar.cc/150?u=alex_rivera_v2', time: '10:10', type: 'text' }
    ]
  },
  {
    id: 'g2',
    name: 'Amigo Invisible Oficina',
    type: 'secret_santa',
    date: '20 Dic',
    members: 12,
    image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=500',
    role: 'organizer',
    isAutoDraw: true,
    budget: '20',
    location: 'Oficina Central',
    participants: [
        { id: 'u1', name: 'Alex Rivera', avatar: 'https://i.pravatar.cc/150?u=alex_rivera_v2', role: 'admin', status: 'accepted' },
        { id: 'f2', name: 'Carlos Ruiz', avatar: 'https://i.pravatar.cc/150?u=carlos_ruiz', role: 'member', status: 'accepted' },
        { id: 'f4', name: 'David P.', avatar: 'https://i.pravatar.cc/150?u=david_p', role: 'member', status: 'rejected' },
        { id: 'f5', name: 'Sofía L.', avatar: 'https://i.pravatar.cc/150?u=sofia_l', role: 'member', status: 'pending' }
    ],
    expenses: [],
    chatHistory: [
        { id: 1, text: 'Recordad que el presupuesto son 20€ máximo.', sender: 'Alex Rivera', avatar: 'https://i.pravatar.cc/150?u=alex_rivera_v2', isMe: true, time: '09:00', type: 'text' }
    ]
  },
  {
    id: 'g3',
    name: 'Boda Carlos & Ana',
    type: 'wedding',
    date: '15 Nov',
    members: 45,
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=500',
    role: 'participant',
    budget: '150',
    participants: [
        { id: 'f2', name: 'Carlos Ruiz', avatar: 'https://i.pravatar.cc/150?u=carlos_ruiz', role: 'admin', status: 'accepted' },
        { id: 'u1', name: 'Alex Rivera', avatar: 'https://i.pravatar.cc/150?u=alex_rivera_v2', role: 'member', status: 'accepted' }
    ],
    expenses: [
        { id: 'e1', title: 'Reserva Restaurante', amount: 500.00, date: '01 Sep', paidBy: 'Carlos Ruiz', receiptImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&q=80&w=300' }
    ],
    chatHistory: []
  }
];

export const MOCK_WISHLIST: Gift[] = [
  {
    id: 'w1',
    name: 'Reloj Inteligente Ultra',
    price: 249.00,
    originalPrice: 299.00, // Price drop simulation
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=500',
    status: 'available',
    url: 'https://amazon.com/watch',
    category: 'Tech',
    priceHistory: [
        { date: '1 Sep', price: 320 },
        { date: '15 Sep', price: 310 },
        { date: '1 Oct', price: 299 },
        { date: '15 Oct', price: 299 },
        { date: '1 Nov', price: 280 },
        { date: 'Hoy', price: 249 }
    ]
  },
  {
    id: 'w2',
    name: 'Auriculares Noise C.',
    price: 150.00,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=500',
    status: 'reserved',
    suggestedBy: 'Maria',
    url: 'https://amazon.com/headphones',
    category: 'Tech',
    priceHistory: [
        { date: '1 Sep', price: 160 },
        { date: '1 Oct', price: 160 },
        { date: '1 Nov', price: 155 },
        { date: 'Hoy', price: 150 }
    ]
  },
  {
    id: 'w3',
    name: 'Set Cerveza Artesanal',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1662045086750-7170f20d6f46?auto=format&fit=crop&q=80&w=500',
    status: 'available',
    category: 'Hogar',
    priceHistory: [
        { date: '1 Sep', price: 40 },
        { date: '1 Oct', price: 42 },
        { date: '1 Nov', price: 45 },
        { date: 'Hoy', price: 45 }
    ]
  }
];

// New Mock Data for Search
export const MOCK_ALL_USERS: Friend[] = [
  { id: 'u10', name: 'Pedro Pascal', username: '@pedro_p', avatar: 'https://i.pravatar.cc/150?u=pedro', status: 'online', mutualGroups: 0, friendshipLevel: 0, requestStatus: 'none', birthday: '02 Apr' },
  { id: 'u11', name: 'Lucia Fer', username: '@lucia_f', avatar: 'https://i.pravatar.cc/150?u=lucia', status: 'offline', mutualGroups: 1, friendshipLevel: 0, requestStatus: 'none', birthday: '15 Sep' },
  { id: 'u12', name: 'Marcos T.', username: '@mark_t', avatar: 'https://i.pravatar.cc/150?u=marcos', status: 'busy', mutualGroups: 0, friendshipLevel: 0, requestStatus: 'none', birthday: '10 Jun' },
];
