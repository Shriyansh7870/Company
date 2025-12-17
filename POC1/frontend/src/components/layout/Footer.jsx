import { Link } from 'react-router-dom';
import {
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  RightOutlined,
  SafetyCertificateOutlined,
  TeamOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import { companyInfo, products } from '../../data/siteData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-[#0077B6] to-[#023E8A] text-white">
      {/* Stats Bar */}
      <div className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="flex items-center gap-3">
              <TrophyOutlined className="text-3xl text-yellow-400" />
              <div>
                <p className="text-2xl font-bold">10+</p>
                <p className="text-xs text-white/70">Years Experience</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <TeamOutlined className="text-3xl text-green-400" />
              <div>
                <p className="text-2xl font-bold">1000+</p>
                <p className="text-xs text-white/70">Happy Customers</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <SafetyCertificateOutlined className="text-3xl text-cyan-400" />
              <div>
                <p className="text-2xl font-bold">100%</p>
                <p className="text-xs text-white/70">Quality Assured</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <img
                src="/logo.png"
                alt="Purifier India"
                className="h-28 w-auto object-contain"
              />
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              {companyInfo.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-8 h-1 bg-cyan-400 rounded"></span>
              Our Products
            </h4>
            <ul className="space-y-2">
              {products.slice(0, 5).map((product) => (
                <li key={product.id}>
                  <Link
                    to={`/products/${product.id}`}
                    className="flex items-center gap-2 text-white/70 hover:text-white hover:pl-2 transition-all duration-300 text-sm font-medium no-underline"
                  >
                    <RightOutlined className="text-xs text-cyan-400" />
                    {product.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-8 h-1 bg-cyan-400 rounded"></span>
              Contact Us
            </h4>
            <div className="space-y-4">
              <a
                href={`tel:${companyInfo.phone}`}
                className="flex items-center gap-3 text-white/80 hover:text-white transition-colors no-underline group"
              >
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-cyan-400 transition-colors">
                  <PhoneOutlined className="text-lg" />
                </div>
                <div>
                  <p className="text-xs text-white/50">Call Us</p>
                  <p className="text-sm font-semibold">{companyInfo.phone}</p>
                </div>
              </a>

              <a
                href={`mailto:${companyInfo.email}`}
                className="flex items-center gap-3 text-white/80 hover:text-white transition-colors no-underline group"
              >
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-cyan-400 transition-colors">
                  <MailOutlined className="text-lg" />
                </div>
                <div>
                  <p className="text-xs text-white/50">Email Us</p>
                  <p className="text-sm font-semibold">{companyInfo.email}</p>
                </div>
              </a>
            </div>
          </div>

          {/* Address */}
          <div>
            <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-8 h-1 bg-cyan-400 rounded"></span>
              Visit Us
            </h4>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <EnvironmentOutlined className="text-lg" />
              </div>
              <p className="text-sm text-white/80 leading-relaxed">
                {companyInfo.address}
              </p>
            </div>

            {/* Social Links Placeholder */}
            <div className="mt-6">
              <p className="text-xs text-white/50 mb-2">Follow Us</p>
              <div className="flex gap-2">
                {['facebook', 'instagram', 'twitter', 'linkedin'].map((social) => (
                  <div
                    key={social}
                    className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-cyan-400 cursor-pointer transition-colors"
                  >
                    <span className="text-xs font-bold uppercase">{social[0]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-sm">
            <p className="text-white/70">
              © {currentYear} <span className="font-semibold text-white">{companyInfo.name}</span>. All rights reserved.
            </p>
            <p className="text-white/50">
              Clean Water • Advanced Technology • Reliable Service
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
