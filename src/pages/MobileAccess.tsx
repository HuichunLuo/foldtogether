import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { QrCode, Smartphone, Wifi, ArrowLeft, Copy, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import BottomNavbar from '@/components/BottomNavbar';

const MobileAccessPage = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [networkUrl, setNetworkUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // 获取当前页面的网络URL
    const currentUrl = window.location.href;
    const networkUrl = currentUrl.replace('localhost', '192.168.1.132');
    setNetworkUrl(networkUrl);
  }, []);

  const generateQRCode = () => {
    // 使用在线QR码生成服务
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(networkUrl)}`;
    return qrUrl;
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(networkUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 pb-16">
      {/* 顶部导航栏 */}
      <div className="px-4 py-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <Button
            onClick={() => navigate("/")}
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white hover:bg-gray-800"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            {t('common.back')}
          </Button>
          <h1 className="text-lg font-semibold text-white">移动端访问</h1>
          <div className="w-16"></div>
        </div>
      </div>

      {/* 主要内容 */}
      <div className="px-4 py-6">
        <Card className="bg-gray-800 border-gray-700 max-w-md mx-auto">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Smartphone className="w-5 h-5" />
              手机访问演示
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* 二维码 */}
            <div className="text-center">
              <div className="mb-4">
                <img 
                  src={generateQRCode()} 
                  alt="QR Code" 
                  className="mx-auto border border-gray-600 rounded-lg"
                />
              </div>
              <p className="text-gray-300 text-sm mb-4">扫描二维码在手机上访问</p>
            </div>

            {/* 网络地址 */}
            <div className="space-y-3">
              <div className="bg-gray-700 p-3 rounded-lg">
                <p className="text-white font-mono text-sm break-all">{networkUrl}</p>
              </div>
              <Button 
                onClick={copyToClipboard}
                className="w-full"
                variant="outline"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    已复制
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    复制链接
                  </>
                )}
              </Button>
            </div>
            
            {/* 使用说明 */}
            <div className="space-y-3">
              <h3 className="text-white font-medium">使用说明：</h3>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-gray-300">
                  <Wifi className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">确保手机和电脑连接到同一个WiFi网络</span>
                </div>
                <div className="flex items-start gap-2 text-gray-300">
                  <Smartphone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">使用手机浏览器扫描二维码或输入地址</span>
                </div>
                <div className="flex items-start gap-2 text-gray-300">
                  <QrCode className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">扫描后即可在手机上查看完整演示</span>
                </div>
              </div>
            </div>

            {/* 注意事项 */}
            <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-3">
              <p className="text-blue-300 text-sm">
                💡 如果无法访问，请检查电脑防火墙设置或确保开发服务器正在运行
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNavbar />
    </div>
  );
};

export default MobileAccessPage;
