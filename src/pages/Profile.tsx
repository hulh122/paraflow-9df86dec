import { mockUser, mockUserCollection } from '../data/mockData';

function Profile() {
  const menuItems = [
    {
      id: 'orders',
      icon: 'fas fa-box',
      iconColor: 'rgba(163, 136, 238, 1)',
      title: '订单管理',
      hasArrow: true
    },
    {
      id: 'address',
      icon: 'fas fa-map-marker-alt',
      iconColor: 'rgba(255, 143, 171, 1)',
      title: '收货地址',
      hasArrow: true
    },
    {
      id: 'coupons',
      icon: 'fas fa-ticket',
      iconColor: 'rgba(255, 217, 102, 1)',
      title: '我的优惠券',
      hasArrow: true,
      badge: '2张未使用'
    },
    {
      id: 'support',
      icon: 'fas fa-headset',
      iconColor: 'rgba(123, 204, 248, 1)',
      title: '客服与帮助',
      hasArrow: true
    }
  ];

  const settingsItems = [
    {
      id: 'settings',
      icon: 'fas fa-sliders-h',
      iconColor: 'rgba(122, 120, 129, 1)',
      title: '设置',
      hasArrow: true
    },
    {
      id: 'privacy',
      icon: 'fas fa-shield-blank',
      iconColor: 'rgba(122, 120, 129, 1)',
      title: '隐私政策',
      hasArrow: true
    },
    {
      id: 'logout',
      icon: '',
      iconColor: '',
      title: '退出登录',
      hasArrow: false,
      isLogout: true
    }
  ];

  return (
    <div>
      {/* User Profile Section */}
      <div className="pt-4 pr-6 pb-4 pl-6 rounded-br-3xl rounded-bl-3xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden">
            <img 
              src={mockUser.avatar} 
              alt={mockUser.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-[20px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>{mockUser.name}</h1>
              <div 
                className="px-2 py-0.5 rounded-full text-[12px]" 
                style={{ backgroundColor: 'rgba(241, 242, 246, 1)', color: 'rgba(122, 120, 129, 1)' }}
              >
                UID: {mockUser.uid}
              </div>
            </div>
            <p className="mt-1 text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
              收藏了 {mockUser.collectionCount} 个 Labubu
            </p>
          </div>
          <button className="flex justify-center items-center w-8 h-8">
            <i className="fas fa-gear text-xl" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
          </button>
        </div>
        <button 
          className="flex justify-center items-center gap-2 w-full mt-4 pt-3 pb-3 rounded-2xl text-[14px] font-medium"
          style={{ backgroundColor: 'rgba(241, 242, 246, 1)', color: 'rgba(61, 57, 72, 1)' }}
        >
          <i className="fas fa-pen-to-square" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
          <span>编辑个人资料</span>
        </button>
      </div>

      {/* Collection Section */}
      <div className="mt-6 pr-6 pl-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>我的 Labubu 收藏</h2>
          <a href="#" className="flex items-center text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
            <span>全部</span>
            <i className="fas fa-chevron-right text-xs ml-1"></i>
          </a>
        </div>
        <div className="overflow-x-auto flex gap-4 pb-2">
          {mockUserCollection.items.map((item) => (
            <div key={item.id} className="min-w-[140px] rounded-3xl overflow-hidden" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
              <div className="w-[140px] h-[140px] overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="pt-3 pr-3 pb-3 pl-3">
                <h3 className="text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium overflow-hidden" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                  {item.name}
                </h3>
                <div className="flex justify-between items-center">
                  <div className="text-[10px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                    {item.obtainedAt} 获得
                  </div>
                  <button className="flex justify-center items-center w-6 h-6">
                    <i className="fas fa-share-nodes" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Menu Section */}
      <div className="mt-6 pr-6 pl-6">
        <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
          {menuItems.map((item, index) => (
            <a 
              key={item.id} 
              href="#" 
              className={`flex justify-between items-center pt-4 pr-4 pb-4 pl-4 ${
                index < menuItems.length - 1 ? 'border-b border-solid' : ''
              }`}
              style={{ borderColor: 'rgba(241, 242, 246, 1)' }}
            >
              <div className="flex items-center">
                <div 
                  className="flex justify-center items-center w-10 h-10 mr-4 rounded-2xl"
                  style={{ backgroundColor: 'rgba(247, 245, 252, 1)' }}
                >
                  <i className={`${item.icon} text-lg`} style={{ color: item.iconColor }}></i>
                </div>
                <span className="text-[14px]" style={{ color: 'rgba(61, 57, 72, 1)' }}>{item.title}</span>
              </div>
              {item.hasArrow && (
                <div className="flex items-center">
                  {item.badge && (
                    <span className="mr-2 text-[12px]" style={{ color: 'rgba(163, 136, 238, 1)' }}>
                      {item.badge}
                    </span>
                  )}
                  <i className="fas fa-chevron-right" style={{ color: 'rgba(182, 181, 186, 1)' }}></i>
                </div>
              )}
            </a>
          ))}
        </div>
      </div>

      {/* Community Section */}
      <div className="mt-6 pr-6 pl-6">
        <div className="relative pt-4 pr-4 pb-4 pl-4 rounded-3xl overflow-hidden" style={{ backgroundColor: 'rgba(163, 136, 238, 1)' }}>
          <div className="relative" style={{ zIndex: 10 }}>
            <h3 className="mb-1 text-[16px] font-medium" style={{ color: 'rgba(255, 255, 255, 1)' }}>
              加入Labubu社区
            </h3>
            <p className="mb-3 text-[12px]" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
              分享你的收藏，认识更多爱好者
            </p>
            <button 
              className="pt-2 pr-4 pb-2 pl-4 rounded-2xl text-[12px] font-medium"
              style={{ backgroundColor: 'rgba(255, 255, 255, 1)', color: 'rgba(163, 136, 238, 1)' }}
            >
              立即加入
            </button>
          </div>
          <div className="absolute right-0 bottom-0">
            <img 
              src="https://static-dev.paraflowcontent.com/public/resource/image/174c7472-5252-4a66-8264-d5268fe26258.jpeg" 
              alt="一群可爱的Labubu玩偶聚在一起，社区互动场景"
              className="opacity-60"
            />
          </div>
        </div>
      </div>

      {/* Settings Section */}
      <div className="mt-6 mb-6 pr-6 pl-6">
        <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
          {settingsItems.map((item, index) => (
            <a 
              key={item.id} 
              href="#" 
              className={`flex items-center pt-4 pr-4 pb-4 pl-4 ${
                index < settingsItems.length - 1 ? 'border-b border-solid' : ''
              } ${item.isLogout ? 'justify-center' : 'justify-between'}`}
              style={{ borderColor: 'rgba(241, 242, 246, 1)' }}
            >
              {!item.isLogout ? (
                <>
                  <div className="flex items-center">
                    <div 
                      className="flex justify-center items-center w-10 h-10 mr-4 rounded-2xl"
                      style={{ backgroundColor: 'rgba(247, 245, 252, 1)' }}
                    >
                      <i className={`${item.icon} text-lg`} style={{ color: item.iconColor }}></i>
                    </div>
                    <span className="text-[14px]" style={{ color: 'rgba(61, 57, 72, 1)' }}>{item.title}</span>
                  </div>
                  <i className="fas fa-chevron-right" style={{ color: 'rgba(182, 181, 186, 1)' }}></i>
                </>
              ) : (
                <span className="text-[14px]" style={{ color: 'rgba(231, 76, 60, 1)' }}>{item.title}</span>
              )}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Profile;