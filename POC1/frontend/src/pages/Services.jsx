import { Link } from 'react-router-dom';
import { Row, Col, Card, Button, Collapse } from 'antd';
import { motion } from 'framer-motion';
import {
  CheckCircleOutlined,
  ToolOutlined,
  SyncOutlined,
  AppstoreOutlined,
  FileProtectOutlined,
  PhoneOutlined,
  SolutionOutlined,
  SafetyCertificateOutlined,
  ClockCircleOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { companyInfo, services, faqs } from '../data/siteData';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const iconMap = {
  ToolOutlined: <ToolOutlined />,
  SyncOutlined: <SyncOutlined />,
  AppstoreOutlined: <AppstoreOutlined />,
  FileProtectOutlined: <FileProtectOutlined />,
  PhoneOutlined: <PhoneOutlined />,
  SolutionOutlined: <SolutionOutlined />,
};

const Services = () => {
  const serviceProcess = [
    { step: 1, title: 'Contact Us', description: 'Reach out to us via phone, email, or contact form', icon: <PhoneOutlined /> },
    { step: 2, title: 'Site Assessment', description: 'Our team visits your site for water quality analysis', icon: <SolutionOutlined /> },
    { step: 3, title: 'Proposal', description: 'We provide a customized solution and quotation', icon: <FileProtectOutlined /> },
    { step: 4, title: 'Installation', description: 'Professional installation by our trained technicians', icon: <ToolOutlined /> },
    { step: 5, title: 'Training', description: 'Complete training on system operation and maintenance', icon: <TeamOutlined /> },
    { step: 6, title: 'Ongoing Support', description: 'Continuous maintenance and service support', icon: <SyncOutlined /> },
  ];

  const faqItems = faqs.map((faq, index) => ({
    key: index,
    label: <span className="font-medium text-gray-800 text-sm sm:text-base">{faq.question}</span>,
    children: <p className="text-gray-600 text-sm sm:text-base">{faq.answer}</p>,
  }));

  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 p-2">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4">
              Our Services
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-blue-200 max-w-2xl">
              Comprehensive maintenance and support services for your water purification systems
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-8 sm:mb-12"
          >
            <span className="text-blue-600 font-semibold text-xs sm:text-sm uppercase tracking-wider">What We Offer</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-3 sm:mb-4">
              Maintenance & Support Services
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto px-4">
              Our RO systems are designed for minimal maintenance. We provide comprehensive support to ensure optimal performance.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <Row gutter={[16, 16]}>
              {services.map((service) => (
                <Col xs={24} sm={12} lg={8} key={service.id}>
                  <motion.div variants={fadeInUp}>
                    <Card className="h-full text-center hover:shadow-xl transition-all duration-300 border-0 shadow-lg rounded-xl sm:rounded-2xl group">
                      <div className="w-14 h-14 sm:w-16 md:w-20 sm:h-16 md:h-20 bg-blue-100 rounded-xl sm:rounded-2xl flex items-center justify-center text-2xl sm:text-3xl md:text-4xl text-blue-600 mx-auto mb-4 sm:mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        {iconMap[service.icon]}
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 sm:mb-3">{service.title}</h3>
                      <p className="text-gray-600 text-sm sm:text-base">{service.description}</p>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-8 sm:mb-12"
          >
            <span className="text-blue-600 font-semibold text-xs sm:text-sm uppercase tracking-wider">How It Works</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-3 sm:mb-4">
              Our Service Process
            </h2>
          </motion.div>

          <div className="relative">
            <Row gutter={[16, 24]}>
              {serviceProcess.map((process, index) => (
                <Col xs={12} sm={12} lg={8} key={process.step}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="relative inline-block mb-4 sm:mb-6">
                      <div className="w-14 h-14 sm:w-16 md:w-20 sm:h-16 md:h-20 bg-blue-600 rounded-full flex items-center justify-center text-xl sm:text-2xl md:text-3xl text-white">
                        {process.icon}
                      </div>
                      <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-6 h-6 sm:w-8 sm:h-8 bg-blue-800 rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm">
                        {process.step}
                      </div>
                    </div>
                    <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-800 mb-1 sm:mb-2">{process.title}</h3>
                    <p className="text-gray-600 text-xs sm:text-sm line-clamp-2">{process.description}</p>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </div>
        </div>
      </section>

      {/* AMC Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <Row gutter={[24, 32]} align="middle">
            <Col xs={24} lg={12}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <span className="text-blue-300 font-semibold text-xs sm:text-sm uppercase tracking-wider">Annual Maintenance Contract</span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 mb-4 sm:mb-6">
                  AMC Services
                </h2>
                <p className="text-blue-100 text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6">
                  Our Annual Maintenance Contract (AMC) ensures worry-free operation of your water purification system throughout the year.
                </p>
                <ul className="space-y-2 sm:space-y-3 md:space-y-4 mb-6 sm:mb-8">
                  {[
                    'Regular preventive maintenance visits',
                    'Filter and membrane replacements',
                    'Priority technical support',
                    'Genuine spare parts at discounted rates',
                    'System performance monitoring',
                    'Emergency breakdown support',
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base">
                      <CheckCircleOutlined className="text-blue-400 text-base sm:text-lg flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact">
                  <Button size="large" className="w-full sm:w-auto h-11 sm:h-12 px-6 sm:px-8 bg-white text-blue-600 hover:bg-gray-100 border-none font-semibold">
                    Get AMC Quote
                  </Button>
                </Link>
              </motion.div>
            </Col>
            <Col xs={24} lg={12}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <Row gutter={[12, 12]}>
                  {[
                    { icon: <ClockCircleOutlined />, title: '24/7 Support', desc: 'Round the clock assistance' },
                    { icon: <SafetyCertificateOutlined />, title: 'Certified Technicians', desc: 'Trained professionals' },
                    { icon: <AppstoreOutlined />, title: 'Genuine Parts', desc: 'Original components only' },
                    { icon: <SyncOutlined />, title: 'Regular Servicing', desc: 'Scheduled maintenance' },
                  ].map((item, index) => (
                    <Col xs={12} key={index}>
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 text-center">
                        <div className="text-xl sm:text-2xl md:text-3xl text-blue-400 mb-1 sm:mb-2">{item.icon}</div>
                        <div className="font-semibold mb-0.5 sm:mb-1 text-xs sm:text-sm md:text-base">{item.title}</div>
                        <div className="text-blue-200 text-xs sm:text-sm">{item.desc}</div>
                      </div>
                    </Col>
                  ))}
                </Row>
              </motion.div>
            </Col>
          </Row>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <Row gutter={[24, 32]}>
            <Col xs={24} lg={10}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <span className="text-blue-600 font-semibold text-xs sm:text-sm uppercase tracking-wider">FAQ</span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-3 sm:mb-4">
                  Frequently Asked Questions
                </h2>
                <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">
                  Find answers to common questions about our services and products.
                </p>
                <Link to="/contact">
                  <Button type="primary" size="large" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700">
                    Have More Questions?
                  </Button>
                </Link>
              </motion.div>
            </Col>
            <Col xs={24} lg={14}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <Collapse
                  items={faqItems}
                  defaultActiveKey={['0']}
                  accordion
                  className="bg-transparent border-0"
                  expandIconPosition="end"
                />
              </motion.div>
            </Col>
          </Row>
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 sm:py-12 md:py-16 bg-blue-600">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center text-white"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">
              Need Service or Support?
            </h2>
            <p className="text-blue-100 mb-4 sm:mb-6 max-w-xl mx-auto text-sm sm:text-base px-4">
              Our team is ready to help you with installation, maintenance, and technical support.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
              <Link to="/contact" className="w-full sm:w-auto">
                <Button size="large" className="w-full sm:w-auto h-11 sm:h-12 px-6 sm:px-8 bg-white text-blue-600 hover:bg-gray-100 border-none font-semibold">
                  Contact Us
                </Button>
              </Link>
              <a href={`tel:${companyInfo.phone}`} className="w-full sm:w-auto">
                <Button size="large" ghost className="w-full sm:w-auto h-11 sm:h-12 px-6 sm:px-8 border-white text-white hover:bg-white hover:text-blue-600 font-semibold">
                  <PhoneOutlined /> <span className="ml-1">{companyInfo.phone}</span>
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
