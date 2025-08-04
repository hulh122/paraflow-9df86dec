import type { LabubuSeries, LabubuItem, User, UserCollection } from '../types';

// Mock Labubu items
export const mockLabubuItems: LabubuItem[] = [
  {
    id: 'space-captain',
    name: '太空船长',
    series: '星际探险限定系列',
    image: 'https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg',
    rarity: 'rare',
    probability: 5,
    price: 69,
    description: '稀有款，全球限量发售，仅1000个'
  },
  {
    id: 'space-explorer',
    name: '星际探险家',
    series: '星际探险限定系列',
    image: 'https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg',
    rarity: 'limited',
    probability: 15,
    price: 69,
    description: '限定款'
  },
  {
    id: 'planet-guardian',
    name: '星球守护者',
    series: '星际探险限定系列',
    image: 'https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg',
    rarity: 'common',
    probability: 30,
    price: 69,
    description: '普通款'
  },
  {
    id: 'galaxy-traveler',
    name: '银河旅行者',
    series: '星际探险限定系列',
    image: 'https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg',
    rarity: 'common',
    probability: 50,
    price: 69,
    description: '普通款'
  }
];

// Mock Labubu series
export const mockLabubuSeries: LabubuSeries[] = [
  {
    id: 'space-adventure',
    name: '星际探险限定系列',
    description: 'Labubu太空探险家',
    image: 'https://static-dev.paraflowcontent.com/public/resource/image/5f07d079-b3e0-45ba-835a-97e26bad6639.jpeg',
    price: 69,
    items: mockLabubuItems,
    status: 'drawing'
  },
  {
    id: 'starry-dream',
    name: '星空梦境系列',
    description: '粉色星空限量版',
    image: 'https://static-dev.paraflowcontent.com/public/resource/image/0bbcaba2-69ec-4c32-a568-7947044fbe3f.jpeg',
    price: 69,
    items: [],
    status: 'drawing'
  },
  {
    id: 'ocean-world',
    name: '海洋世界系列',
    description: '蓝色水晶质感',
    image: 'https://static-dev.paraflowcontent.com/public/resource/image/7bef08e3-8f94-4ca3-9a06-1f68ee8dd953.jpeg',
    price: 79,
    items: [],
    status: 'drawing'
  },
  {
    id: 'candy-land',
    name: '糖果仙境系列',
    description: '粉色和紫色渐变色彩',
    image: 'https://static-dev.paraflowcontent.com/public/resource/image/ecd23712-dd92-4b8f-a42b-1f7559f386c1.jpeg',
    price: 59,
    items: [],
    status: 'presale'
  }
];

// Mock user
export const mockUser: User = {
  id: 'user1',
  name: '小迷糊',
  email: 'user@example.com',
  uid: '890345',
  avatar: 'https://static-dev.paraflowcontent.com/public/resource/image/ca986930-0cfc-47d5-a855-d97a2409ba4f.jpeg',
  collectionCount: 12
};

// Mock user collection
export const mockUserCollection: UserCollection = {
  userId: 'user1',
  totalCount: 3,
  items: [
    {
      id: 'pink-limited',
      name: '粉色限量Labubu',
      series: '限量系列',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/742d0a9d-1d4d-4f3f-abbb-4693f5b7a2b6.jpeg',
      rarity: 'limited',
      probability: 10,
      price: 299,
      obtainedAt: '2023/03/12'
    },
    {
      id: 'blue-crystal',
      name: '蓝水晶Labubu',
      series: '水晶系列',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/93b0cfc2-0b40-43c4-9128-565360d2936e.jpeg',
      rarity: 'rare',
      probability: 5,
      price: 349,
      obtainedAt: '2023/05/20'
    },
    {
      id: 'pumpkin',
      name: '南瓜Labubu',
      series: '万圣节限定',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/cc7b983e-9def-4cdd-a152-0cd135935f28.jpeg',
      rarity: 'special',
      probability: 8,
      price: 499,
      obtainedAt: '2023/10/31'
    }
  ]
};