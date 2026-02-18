import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Printer, 
  Users, 
  Settings, 
  BarChart3, 
  Shield, 
  Zap,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: Printer,
      title: 'Yazıcı Yönetimi',
      description: 'Kapsamlı yazıcı envanteri ve durum takibi'
    },
    {
      icon: Users,
      title: 'Kullanıcı Ataması',
      description: 'Yazıcıları kullanıcılara ve departmanlara verimli şekilde ata'
    },
    {
      icon: Settings,
      title: 'Bakım Takibi',
      description: 'Yazıcı bakım aktivitelerini planla ve takip et'
    },
    {
      icon: BarChart3,
      title: 'Maliyet Analizi',
      description: 'Yazdırma maliyetlerini ve kullanım istatistiklerini izle'
    },
    {
      icon: Shield,
      title: 'Güvenli Erişim',
      description: 'Sistem güvenliği için rol tabanlı erişim kontrolü'
    },
    {
      icon: Zap,
      title: 'Gerçek Zamanlı Güncellemeler',
      description: 'Anlık bildirimler ve durum güncellemeleri'
    }
  ];

  const benefits = [
    'Merkezi yazıcı yönetimi',
    'Azaltılmış bakım maliyetleri',
    'Geliştirilmiş kaynak tahsisi',
    'Gelişmiş güvenlik ve erişim kontrolü',
    'Kapsamlı raporlama ve analitik',
    'Kullanıcı dostu arayüz'
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">Yazıcı Yönetim</span>{' '}
                  <span className="block text-primary-600 xl:inline">Sistemi</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Organizasyonunuzun yazıcı filosunu kapsamlı yönetim sistemimizle verimli şekilde yönetin. 
                  Atamaları takip edin, bakımı izleyin ve maliyetleri kolayca optimize edin.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <Link
                      to="/register"
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 md:py-4 md:text-lg md:px-10"
                    >
                      Başlayın
                    </Link>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <Link
                      to="/login"
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary-700 bg-primary-100 hover:bg-primary-200 md:py-4 md:text-lg md:px-10"
                    >
                      Giriş Yap
                    </Link>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <div className="h-56 w-full bg-gradient-to-r from-primary-400 to-primary-600 sm:h-72 md:h-96 lg:w-full lg:h-full flex items-center justify-center">
            <Printer className="h-32 w-32 text-white opacity-80" />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-primary-600 font-semibold tracking-wide uppercase">Özellikler</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Yazıcıları yönetmek için ihtiyacınız olan her şey
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
              Kapsamlı sistemimiz, yazıcı filonuzu verimli şekilde yönetmek için ihtiyacınız olan tüm araçları sağlar.
            </p>
          </div>

          <div className="mt-10">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <div key={index} className="relative">
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-primary-500 text-white">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900">{feature.title}</p>
                  <p className="mt-2 ml-16 text-base text-gray-500">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-primary-600 font-semibold tracking-wide uppercase">Faydalar</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Sistemimizi neden seçmelisiniz?
            </p>
          </div>

          <div className="mt-10">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                  <p className="text-base text-gray-700">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-700">
        <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            <span className="block">Başlamaya hazır mısınız?</span>
            <span className="block">Yazıcılarınızı bugün yönetmeye başlayın.</span>
          </h2>
          <p className="mt-4 text-lg leading-6 text-primary-200">
            Yazıcı yönetim sistemimize güvenen binlerce organizasyona katılın.
          </p>
          <Link
            to="/register"
            className="mt-8 w-full inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-primary-600 bg-white hover:bg-gray-50 sm:w-auto"
          >
            Başlayın
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home; 