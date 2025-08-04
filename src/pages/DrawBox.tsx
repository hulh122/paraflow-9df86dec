import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { mockLabubuItems } from '../data/mockData';
import type { LabubuItem, DrawResult } from '../types';

function DrawBox() {
  const { seriesId } = useParams<{ seriesId: string }>();
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawResult, setDrawResult] = useState<DrawResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  // Get series info based on seriesId
  const getSeriesInfo = (id: string | undefined) => {
    const seriesMap: Record<string, any> = {
      'space-adventure': {
        name: '星际探险限定系列',
        subtitle: 'Labubu太空探险家',
        boxImage: 'https://static-dev.paraflowcontent.com/public/resource/image/5f07d079-b3e0-45ba-835a-97e26bad6639.jpeg',
        price: 69
      },
      'starry-dream': {
        name: '星空梦境系列',
        subtitle: '粉色星空限量版',
        boxImage: 'https://static-dev.paraflowcontent.com/public/resource/image/0bbcaba2-69ec-4c32-a568-7947044fbe3f.jpeg',
        price: 69
      },
      'ocean-world': {
        name: '海洋世界系列',
        subtitle: '蓝色水晶质感',
        boxImage: 'https://static-dev.paraflowcontent.com/public/resource/image/7bef08e3-8f94-4ca3-9a06-1f68ee8dd953.jpeg',
        price: 79
      }
    };
    return seriesMap[id || 'space-adventure'] || seriesMap['space-adventure'];
  };

  const currentSeries = getSeriesInfo(seriesId);

  const handleDraw = () => {
    if (isDrawing || showResult) return;

    setIsDrawing(true);
    setShowResult(false);

    // Simulate drawing animation
    setTimeout(() => {
      // Calculate random draw result based on probabilities
      const random = Math.random() * 100;
      let cumulativeProbability = 0;
      let drawnItem: LabubuItem | undefined;

      for (const item of mockLabubuItems) {
        cumulativeProbability += item.probability;
        if (random <= cumulativeProbability) {
          drawnItem = item;
          break;
        }
      }

      if (drawnItem) {
        setDrawResult({ success: true, item: drawnItem });
        setShowResult(true);
      }
      setIsDrawing(false);
    }, 2000);
  };

  const resetDraw = () => {
    setShowResult(false);
    setDrawResult(null);
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'rare':
        return 'rgba(255, 143, 171, 1)';
      case 'limited':
        return 'rgba(123, 204, 248, 1)';
      case 'special':
        return 'rgba(255, 217, 102, 1)';
      default:
        return 'rgba(130, 224, 170, 1)';
    }
  };

  const getRarityLabel = (rarity: string) => {
    switch (rarity) {
      case 'rare':
        return '稀有';
      case 'limited':
        return '限定';
      case 'special':
        return '特殊';
      default:
        return '普通';
    }
  };

  return (
    <div>
      {/* Header */}
      <header className="flex justify-between items-center h-14 pr-6 pl-6 py-1.5">
        <div className="flex items-center">
          <Link to="/draw" className="flex justify-center items-center w-8 h-8 mr-2">
            <i className="fas fa-chevron-left text-lg" style={{ color: 'rgba(61, 57, 72, 1)' }}></i>
          </Link>
          <div>
            <h1 className="text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>{currentSeries.name}</h1>
            <p className="text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>{currentSeries.subtitle}</p>
          </div>
        </div>
        <div className="bg-transparent flex justify-center items-center w-8 h-8">
          <i className="fas fa-history" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-col pr-6 pl-6">
        {/* Probability Section */}
        <div className="mb-5 pt-4 pr-4 pb-4 pl-4 rounded-3xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
          <h2 className="mb-3 text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>抽盒概率</h2>
          {mockLabubuItems.map((item, index) => (
            <div key={item.id} className={`mb-3 ${index === mockLabubuItems.length - 1 ? 'mb-1' : ''}`}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-[14px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                  {item.name} ({getRarityLabel(item.rarity)})
                </span>
                <span className="text-[12px] font-medium" style={{ color: getRarityColor(item.rarity) }}>
                  {item.probability}%
                </span>
              </div>
              <div className="w-full h-1 rounded" style={{ backgroundColor: 'rgba(241, 242, 246, 1)' }}>
                <div 
                  className="h-1 rounded" 
                  style={{ backgroundColor: getRarityColor(item.rarity), width: `${item.probability}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Drawing Animation/Result Area */}
        {!showResult ? (
          <div className="flex flex-col items-center mb-5 pt-4 pr-4 pb-4 pl-4 rounded-3xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
            <div className={`flex justify-center items-center w-[240px] h-[240px] mb-4 ${isDrawing ? 'animate-bounce' : ''}`}>
              <img 
                src={currentSeries.boxImage} 
                alt="彩色神秘盒子，星际主题的Labubu潮玩盒子，带有星星和宇宙元素装饰" 
                className="w-[240px] h-[240px] object-cover"
              />
            </div>
            <div className="text-center">
              <h3 className="mb-2 text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                {isDrawing ? '正在开启太空探险...' : '准备好开启你的太空探险了吗？'}
              </h3>
              <p className="text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                {isDrawing ? '请稍等，正在揭晓你的专属Labubu' : '点击下方按钮，揭晓你的专属Labubu'}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center mb-5 pt-4 pr-4 pb-4 pl-4 rounded-3xl" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
            <div className="flex justify-center items-center w-[240px] h-[240px] mb-4 animate-bounce">
              <img 
                src={drawResult?.item?.image} 
                alt={drawResult?.item?.name} 
                className="w-[240px] h-[240px] object-cover"
              />
            </div>
            <div className="text-center mb-4">
              <div className="flex justify-center mb-1">
                <span 
                  className="px-2 py-0.5 rounded-full text-[10px]" 
                  style={{ 
                    backgroundColor: getRarityColor(drawResult?.item?.rarity || 'common'), 
                    color: 'rgba(255, 255, 255, 1)' 
                  }}
                >
                  {getRarityLabel(drawResult?.item?.rarity || 'common')}款
                </span>
              </div>
              <h3 className="mb-1 text-[20px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                恭喜！欧气爆发！
              </h3>
              <h4 className="mb-2 text-[16px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>
                你获得了「{drawResult?.item?.name}」
              </h4>
              <p className="text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                {drawResult?.item?.description}
              </p>
            </div>
            <div className="flex gap-3">
              <button 
                className="pt-2 pr-4 pb-2 pl-4 border border-solid rounded-2xl text-[14px] font-medium"
                style={{ 
                  backgroundColor: 'rgba(255, 255, 255, 1)', 
                  color: 'rgba(163, 136, 238, 1)', 
                  borderColor: 'rgba(163, 136, 238, 1)' 
                }}
              >
                加入收藏
              </button>
              <button 
                className="pt-2 pr-4 pb-2 pl-4 rounded-2xl text-[14px] font-medium"
                style={{ backgroundColor: 'rgba(163, 136, 238, 1)', color: 'rgba(255, 255, 255, 1)' }}
              >
                立即寄出
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Draw Button */}
      <div className="flex flex-col mt-6">
        <div className="pr-6 pb-6 pl-6">
          <button 
            onClick={showResult ? resetDraw : handleDraw}
            disabled={isDrawing}
            className={`flex justify-center items-center w-full pt-4 pb-4 rounded-2xl text-[16px] font-medium relative overflow-hidden ${
              isDrawing ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            style={{ backgroundColor: 'rgba(163, 136, 238, 1)', color: 'rgba(255, 255, 255, 1)' }}
          >
            <span style={{ zIndex: 10 }}>
              {showResult ? '再抽一次 ¥69' : isDrawing ? '抽取中...' : `立即抽取 ¥${currentSeries.price}`}
            </span>
          </button>
        </div>
        <div className="flex justify-center items-center h-[34px]" style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
          <div className="w-[134px] h-[5px] rounded-[3px]" style={{ backgroundColor: 'rgba(0, 0, 0, 0.1)' }}></div>
        </div>
      </div>
    </div>
  );
}

export default DrawBox;