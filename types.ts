
export enum Screen {
  LOGIN = 'LOGIN',
  ONBOARDING = 'ONBOARDING', // New Screen
  HOME = 'HOME',
  GROUP_DETAIL = 'GROUP_DETAIL',
  GROUP_TRANSPARENCY = 'GROUP_TRANSPARENCY',
  REVEAL = 'REVEAL',
  SECRET_SANTA_DASHBOARD = 'SECRET_SANTA_DASHBOARD', 
  PROFILE = 'PROFILE',
  STATS = 'STATS',
  ACHIEVEMENTS = 'ACHIEVEMENTS',
  GIFTS_HISTORY = 'GIFTS_HISTORY',
  WISHLIST = 'WISHLIST',
  SCAN_PRODUCT = 'SCAN_PRODUCT',
  MAGIC_IMPORT = 'MAGIC_IMPORT', 
  CREATE_GROUP = 'CREATE_GROUP',
  ALL_GROUPS = 'ALL_GROUPS',
  FRIENDS = 'FRIENDS',
  ADD_FRIEND = 'ADD_FRIEND',
  FRIEND_DETAIL = 'FRIEND_DETAIL',
  CREATE_FRIEND_LIST = 'CREATE_FRIEND_LIST',
  FRIEND_LIST_DETAIL = 'FRIEND_LIST_DETAIL',
  ALL_FRIEND_LISTS = 'ALL_FRIEND_LISTS',
  NOTIFICATIONS = 'NOTIFICATIONS',
  THANK_YOU_LIST = 'THANK_YOU_LIST',
  THANK_YOU_EDITOR = 'THANK_YOU_EDITOR',
  MEMORIES = 'MEMORIES',
  WARRANTY_WALLET = 'WARRANTY_WALLET',
  HELP_CENTER = 'HELP_CENTER',
  WELCOME_TUTORIAL = 'WELCOME_TUTORIAL',
  ALTERNATIVE_SEARCH = 'ALTERNATIVE_SEARCH',
  LEGAL = 'LEGAL',
  CALENDAR = 'CALENDAR',
  CALENDAR_DAY = 'CALENDAR_DAY',
  ADD_PARTICIPANTS = 'ADD_PARTICIPANTS'
}

export interface UserInterests {
  colors: string[];
  games: string[];
  movies: string[];
  books: string[];
  hobbies: string[];
  brands: string[]; 
}

export interface UserSize {
  id: string;
  label: string;
  value: string;
  icon: string;
}

export interface AvatarFrame {
    id: string;
    name: string;
    borderClass: string; 
    icon?: string; 
    minLevel: number; 
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  points: number;
  level?: number; 
  frameId?: string; 
  interests?: UserInterests; 
  sizes?: UserSize[]; 
}

export interface Friend {
  id: string;
  name: string;
  username: string;
  avatar: string;
  status: 'online' | 'offline' | 'busy';
  mutualGroups: number;
  friendshipLevel: number; 
  requestStatus?: 'none' | 'pending' | 'accepted' | 'rejected'; 
  birthday: string; 
  interests?: UserInterests; 
  sizes?: UserSize[]; 
  frameId?: string; 
}

export interface FriendList {
  id: string;
  name: string;
  icon: string;
  memberIds: string[];
  color: string;
}

export interface PricePoint {
  date: string;
  price: number;
}

export interface Gift {
  id: string;
  name: string;
  price: number;
  originalPrice?: number; 
  priceHistory?: PricePoint[]; 
  isPriceAlertEnabled?: boolean; 
  targetPrice?: number; 
  image: string;
  status: 'available' | 'reserved' | 'purchased';
  suggestedBy?: string;
  preference?: 'none' | 'love' | 'star'; 
  store?: string;
  url?: string; 
  brand?: string;
  category?: string;
  description?: string; 
  model?: string;
  color?: string;
  material?: string;
  style?: string;
  location?: string;
  isAlternative?: boolean; 
  relatedGiftId?: string; 
}

export interface GiftHistoryItem {
    id: string;
    giftName: string;
    image: string;
    price: number;
    date: string;
    personName: string;
    personAvatar: string;
    type: 'given' | 'received';
    eventName?: string;
}

export interface GroupMember {
  id: string;
  name: string;
  avatar: string;
  role: 'admin' | 'member';
  status: 'accepted' | 'pending' | 'rejected';
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  date: string;
  paidBy: string; 
  receiptImage?: string; 
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface ChatMessage {
    id: number;
    text?: string;
    image?: string;
    location?: { lat: number; lng: number };
    poll?: { 
        question: string; 
        options: PollOption[];
        totalVotes: number;
        hasVoted?: boolean; 
        userVotedOptionId?: string;
    };
    sender?: string; 
    avatar?: string; 
    isMe: boolean;
    time: string;
    type: 'text' | 'image' | 'location' | 'poll';
}

export interface Group {
  id: string;
  name: string;
  type: 'birthday' | 'secret_santa' | 'wedding';
  date: string;
  members: number;
  image: string;
  role: 'organizer' | 'participant';
  participants?: GroupMember[];
  location?: string; 
  budget?: string; 
  expenses?: Expense[]; 
  chatHistory?: ChatMessage[]; 
  isSurprise?: boolean; 
  isSurpriseWishlist?: boolean; 
  honoree?: string; 
  isAutoDraw?: boolean; 
  myTarget?: Friend; 
  isTargetRevealed?: boolean; 
  exclusions?: Record<string, string[]>; 
}

export interface AppNotification {
  id: number;
  type: 'alarm' | 'price_down' | 'price_up' | 'gift' | 'chat' | 'system';
  title: string;
  message: string;
  time: string;
  read: boolean;
  icon: string;
  color: string;
  bg: string;
  targetScreen: Screen;
}

export interface WarrantyItem {
    id: string;
    productName: string;
    purchaseDate: string; 
    warrantyDurationMonths: number;
    image: string;
    store: string;
    ticketImage?: string;
}

export interface GalleryItem {
    id: string;
    url: string;
    videoUrl?: string; 
    uploaderAvatar?: string;
    uploaderName?: string;
    reactions: { emoji: string; count: number; userReacted: boolean }[];
    myRating?: number;
}

export interface FeedActivity {
    id: string;
    userId: string;
    userName: string;
    userAvatar: string;
    userFrameId?: string;
    type: 'add_gift' | 'level_up' | 'join_group' | 'upload_photo' | 'achievement';
    content: string; 
    extraData?: {
        image?: string; 
        level?: number;
        badgeIcon?: string;
    };
    time: string;
    likes: number;
    hasLiked: boolean;
}
