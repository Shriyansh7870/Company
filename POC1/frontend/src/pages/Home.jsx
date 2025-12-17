import { Link } from 'react-router-dom';
import { Row, Col, Card, Button, Rate } from 'antd';
import { motion } from 'framer-motion';
import {
  ArrowRightOutlined,
  CheckCircleOutlined,
  SafetyCertificateOutlined,
  ToolOutlined,
  DollarOutlined,
  SettingOutlined,
  CustomerServiceOutlined,
  TeamOutlined,
  GlobalOutlined,
  PhoneOutlined,
  SyncOutlined,
  AppstoreOutlined,
  FileProtectOutlined,
  SolutionOutlined,
} from '@ant-design/icons';
import {
  companyInfo,
  products,
  whyChooseUs,
  services,
  statistics,
  testimonials,
} from '../data/siteData';
import { useTheme } from '../context/ThemeContext';

// Icon mapping
const iconMap = {
  SafetyCertificateOutlined: <SafetyCertificateOutlined />,
  ToolOutlined: <ToolOutlined />,
  CheckCircleOutlined: <CheckCircleOutlined />,
  DollarOutlined: <DollarOutlined />,
  SettingOutlined: <SettingOutlined />,
  CustomerServiceOutlined: <CustomerServiceOutlined />,
  TeamOutlined: <TeamOutlined />,
  GlobalOutlined: <GlobalOutlined />,
  PhoneOutlined: <PhoneOutlined />,
  SyncOutlined: <SyncOutlined />,
  AppstoreOutlined: <AppstoreOutlined />,
  FileProtectOutlined: <FileProtectOutlined />,
  SolutionOutlined: <SolutionOutlined />,
};

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const Home = () => {
  const { colors } = useTheme();

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section
        className="relative  flex items-center py-12"
        style={{ background: 'linear-gradient(135deg, #03045E 0%, #0077B6 50%, #00B4D8 100%)' }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        {/* Animated water drops */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-10%`,
                backgroundColor: colors.accent,
                opacity: 0.3,
              }}
              animate={{
                y: ['0vh', '110vh'],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: Math.random() * 4 + 3,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <Row gutter={[48, 48]} align="middle">
            <Col xs={24} lg={12}>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
              >
                <motion.div variants={fadeInUp}>
                  <span className="inline-block px-5 py-2 rounded-full text-sm font-semibold mb-6 bg-white/20 text-white backdrop-blur-sm">
                    {companyInfo.experience} of Excellence
                  </span>
                </motion.div>
                <motion.h1
                  variants={fadeInUp}
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
                >
                  Commercial & Industrial
                  <span className="block text-cyan-300">Water Purification</span>
                  Systems
                </motion.h1>
                <motion.p
                  variants={fadeInUp}
                  className="text-lg md:text-xl mb-8 leading-relaxed text-blue-100"
                >
                  {companyInfo.tagline}
                </motion.p>
                <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
                  <Link to="/products">
                    <Button
                      size="large"
                      className="h-14 px-8 text-lg font-semibold border-none bg-white text-blue-900 hover:bg-cyan-100"
                    >
                      Explore Products
                      <ArrowRightOutlined />
                    </Button>
                  </Link>
                  <Link to="/contact">
                    <Button
                      size="large"
                      ghost
                      className="h-14 px-8 text-lg font-semibold border-2 border-white text-white hover:bg-white hover:text-blue-900"
                    >
                      Get Free Quote
                    </Button>
                  </Link>
                </motion.div>

                {/* Stats Mini */}
                <motion.div
                  variants={fadeInUp}
                  className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/30"
                >
                  {statistics.slice(0, 3).map((stat) => (
                    <div key={stat.id} className="text-left">
                      <div className="text-3xl font-bold text-white">{stat.value}</div>
                      <div className="text-cyan-200 text-sm">{stat.label}</div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            </Col>
            <Col xs={24} lg={12}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="relative">
                  <img
                    src="/Photo.jpeg"
                    alt="RO Water Purification System"
                    className="w-full h-[600px] mix-blend-multiply"
                  />
                  {/* Floating Badge */}
                  <div className="absolute -bottom-4 -right-4 rounded-2xl shadow-xl p-4 bg-white">
                    <div className="font-bold text-lg text-blue-600">ISO Certified</div>
                    <div className="text-gray-500 text-sm">Quality Standards</div>
                  </div>
                </div>
              </motion.div>
            </Col>
          </Row>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <Row gutter={[48, 48]} align="middle">
            <Col xs={24} lg={12}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <div className="relative">
                  <img
                    src="/PhotoTwo.jpeg"
                    alt="Our Manufacturing Facility"
                    className="rounded-2xl shadow-xl w-full h-[350px] object-contain bg-gray-50"
                  />
                 
                </div>
              </motion.div>
            </Col>
            <Col xs={24} lg={12}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
              >
                <motion.span
                  variants={fadeInUp}
                  className="font-semibold text-sm uppercase tracking-wider text-blue-600"
                >
                  About Us
                </motion.span>
                <motion.h2
                  variants={fadeInUp}
                  className="text-3xl md:text-4xl font-bold mt-2 mb-6 text-gray-800"
                >
                  Leading Water Purification Solutions Provider
                </motion.h2>
                <motion.p variants={fadeInUp} className="text-gray-600 text-lg leading-relaxed mb-6">
                  {companyInfo.name} offers high-performance RO Water Purifiers designed for commercial and institutional use. Built with advanced filtration technology, our systems ensure safe, clean, and great-tasting drinking water.
                </motion.p>
                <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-4 mb-8">
                  {['ISO Certified', 'PAN India Service', 'Expert Team', '24/7 Support'].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircleOutlined className="text-cyan-500 text-lg" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </motion.div>
                <motion.div variants={fadeInUp}>
                  <Link to="/about">
                    <Button
                      type="primary"
                      size="large"
                      className="h-12 px-6 font-semibold bg-blue-600 hover:bg-blue-700"
                    >
                      Learn More About Us
                      <ArrowRightOutlined />
                    </Button>
                  </Link>
                </motion.div>
              </motion.div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <span className="font-semibold text-sm uppercase tracking-wider text-blue-600">
              Our Products
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-gray-800">
              Water Purification Systems
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our range of commercial and industrial RO water purifiers designed for various capacities.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <Row gutter={[24, 24]}>
              {products.map((product) => (
                <Col xs={24} sm={12} lg={8} key={product.id}>
                  <motion.div variants={fadeInUp}>
                    <Card
                      hoverable
                      className="h-full overflow-hidden rounded-2xl border-0 shadow-lg hover:shadow-2xl transition-all duration-300"
                      cover={
                        <div className="relative h-64 overflow-hidden bg-gray-50">
                          <img
                            alt={product.name}
                            src={product.image}
                            className="w-full h-full object-contain p-2"
                          />
                          {product.badge && (
                            <span className="absolute top-4 left-4 px-3 py-1 text-white text-xs font-semibold rounded-full bg-blue-800">
                              {product.badge}
                            </span>
                          )}
                        </div>
                      }
                    >
                      <span className="text-sm font-medium text-blue-600">{product.category}</span>
                      <h3 className="text-xl font-bold mt-1 mb-2 text-gray-800">{product.name}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.overview}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-blue-600">{product.capacity}</span>
                        <Link to={`/products/${product.id}`}>
                          <Button
                            type="primary"
                            className="bg-blue-600 hover:bg-blue-700"
                          >
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mt-12"
          >
            <Link to="/products">
              <Button size="large" className="h-12 px-8 border-blue-600 text-blue-600 hover:bg-blue-50">
                View All Products
                <ArrowRightOutlined />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section
        className="py-20 text-white"
        style={{ background: 'linear-gradient(135deg, #03045E 0%, #0077B6 100%)' }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <span className="font-semibold text-sm uppercase tracking-wider text-cyan-300">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-white">
              Why Choose {companyInfo.shortName}?
            </h2>
            <p className="max-w-2xl mx-auto text-blue-200">
              We are committed to delivering clean and safe drinking water solutions with unmatched quality and service.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <Row gutter={[48, 48]}>
              {whyChooseUs.map((item) => (
                <Col xs={24} sm={12} lg={6} key={item.id}>
                  <motion.div
                    variants={fadeInUp}
                    className="rounded-xl p-6 h-full transition-all duration-300 hover:transform hover:scale-105 bg-white/10 backdrop-blur-sm border border-white/20"
                  >
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-4 bg-cyan-400 text-white">
                      {iconMap[item.icon]}
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-white">{item.title}</h3>
                    <p className="text-sm text-blue-200">{item.description}</p>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gradient-to-r from-cyan-50 to-blue-50">
        <div className="container mx-auto px-4">
          <Row gutter={[24, 24]}>
            {statistics.map((stat, index) => (
              <Col xs={12} md={6} key={stat.id}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold mb-2 text-blue-600">{stat.value}</div>
                  <div className="font-medium text-gray-700">{stat.label}</div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <span className="font-semibold text-sm uppercase tracking-wider text-blue-600">
              Our Services
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-gray-800">
              Maintenance & Support
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our RO systems are designed for minimal maintenance. We provide comprehensive support services.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <Row gutter={[24, 24]}>
              {services.map((service) => (
                <Col xs={24} sm={12} lg={8} key={service.id}>
                  <motion.div variants={fadeInUp}>
                    <Card className="h-full text-center hover:shadow-xl transition-shadow border-0 rounded-xl bg-white">
                      <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl mx-auto mb-4 bg-cyan-100 text-blue-600">
                        {iconMap[service.icon]}
                      </div>
                      <h3 className="text-lg font-semibold mb-2 text-gray-800">{service.title}</h3>
                      <p className="text-gray-600 text-sm">{service.description}</p>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <span className="font-semibold text-sm uppercase tracking-wider text-blue-600">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-gray-800">
              What Our Clients Say
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <Row gutter={[24, 24]}>
              {testimonials.map((testimonial) => (
                <Col xs={24} sm={12} lg={8} key={testimonial.id}>
                  <motion.div variants={fadeInUp}>
                    <Card className="h-full border-0 shadow-lg rounded-xl">
                      <Rate disabled defaultValue={testimonial.rating} className="mb-4 text-cyan-500" />
                      <p className="text-gray-600 mb-6 italic line-clamp-4">&quot;{testimonial.content}&quot;</p>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white bg-blue-600">
                          {testimonial.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">{testimonial.name}</div>
                          <div className="text-sm text-gray-500">{testimonial.designation}, {testimonial.company}</div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-20"
        style={{ background: 'linear-gradient(135deg, #0077B6 0%, #023E8A 100%)' }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center text-white"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready for Clean & Safe Drinking Water?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-cyan-100">
              Contact us today for the best price and expert guidance for your water purification needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact">
                <Button
                  size="large"
                  className="h-14 px-8 text-lg font-semibold border-none bg-white text-blue-900 hover:bg-cyan-100"
                >
                  Get Free Quote
                </Button>
              </Link>
              <a href={`tel:${companyInfo.phone}`}>
                <Button
                  size="large"
                  ghost
                  className="h-14 px-8 text-lg font-semibold border-2 border-white text-white hover:bg-white hover:text-blue-900"
                >
                  <PhoneOutlined />
                  Call Now
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
