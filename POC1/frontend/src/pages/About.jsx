import { Link } from 'react-router-dom';
import { Row, Col, Card, Button } from 'antd';
import { motion } from 'framer-motion';
import {
  CheckCircleOutlined,
  SafetyCertificateOutlined,
  TeamOutlined,
  GlobalOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import { companyInfo, statistics, whyChooseUs, aboutContent } from '../data/siteData';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const About = () => {
  const milestones = [
    { year: '2010', title: 'Company Founded', description: 'Started with a vision to provide clean water solutions' },
    { year: '2013', title: 'ISO Certification', description: 'Achieved ISO certification for quality standards' },
    { year: '2016', title: '100+ Clients', description: 'Crossed 100 satisfied commercial clients' },
    { year: '2019', title: 'PAN India Expansion', description: 'Expanded service network across India' },
    { year: '2022', title: '500+ Installations', description: 'Completed 500+ successful installations' },
    { year: '2024', title: 'Industry Leader', description: 'Recognized as a leading water purification provider' },
  ];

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
              About Us
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-blue-200 max-w-2xl">
              {companyInfo.experience} of excellence in water purification solutions
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 ">
          <Row gutter={[24, 32]} align="middle">
            <Col xs={24} lg={12}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <div className="relative">
                  <img
                    src="/Photo.jpeg"
                    alt="About Purifier India"
                    className="rounded-xl sm:rounded-2xl shadow-xl w-full h-[450px] object-contain bg-gray-50"
                  />
                </div>
              </motion.div>
            </Col>
            <Col xs={24} lg={12} className="lg:mt-0">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
              >
                <motion.span variants={fadeInUp} className="text-blue-600 font-semibold text-xs sm:text-sm uppercase tracking-wider">
                  Our Story
                </motion.span>
                <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-4 sm:mb-6">
                  {companyInfo.name}
                </motion.h2>
                <motion.p variants={fadeInUp} className="text-gray-600 text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
                  {companyInfo.name} is a leading manufacturer of commercial and industrial water purification systems in India. With over {companyInfo.experience} of experience, we have been providing high-quality RO water purifiers designed for various applications.
                </motion.p>
                <motion.p variants={fadeInUp} className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6 hidden sm:block">
                  Built with advanced filtration technology, our systems ensure safe, clean, and great-tasting drinking water even in high TDS and hard water conditions. We are committed to delivering clean and safe drinking water solutions with unmatched quality and service.
                </motion.p>
                <motion.p variants={fadeInUp} className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 hidden md:block">
                  Our systems are engineered for durability, low maintenance, and consistent output, making them the perfect choice for businesses, institutions, and industries across India.
                </motion.p>
                <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-3 sm:gap-4">
                  {['ISO Certified', 'PAN India Service', '500+ Clients', '24/7 Support'].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircleOutlined className="text-blue-600 text-base sm:text-lg flex-shrink-0" />
                      <span className="text-gray-700 font-medium text-sm sm:text-base">{item}</span>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <Card className="h-full rounded-xl sm:rounded-2xl border-0 shadow-lg p-3 sm:p-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-xl sm:rounded-2xl flex items-center justify-center text-2xl sm:text-3xl text-blue-600 mb-4 sm:mb-6">
                    <TrophyOutlined />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">Our Mission</h3>
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                    To provide clean, safe, and affordable drinking water solutions to commercial and industrial establishments across India through innovative water purification technology and exceptional service.
                  </p>
                </Card>
              </motion.div>
            </Col>
            <Col xs={24} md={12}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <Card className="h-full rounded-xl sm:rounded-2xl border-0 shadow-lg p-3 sm:p-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100 rounded-xl sm:rounded-2xl flex items-center justify-center text-2xl sm:text-3xl text-green-600 mb-4 sm:mb-6">
                    <GlobalOutlined />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">Our Vision</h3>
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                    To be the most trusted and preferred water purification solutions provider in India, known for quality, reliability, and customer satisfaction. We aim to contribute to a healthier India with clean water for all.
                  </p>
                </Card>
              </motion.div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
              Our Achievements
            </h2>
            <p className="text-blue-200 text-sm sm:text-base max-w-2xl mx-auto px-4">
              Numbers that speak for our commitment and excellence
            </p>
          </motion.div>
          <Row gutter={[16, 24]}>
            {statistics.map((stat, index) => (
              <Col xs={12} md={6} key={stat.id}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-3 sm:p-6"
                >
                  <div className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold mb-1 sm:mb-2">{stat.value}</div>
                  <div className="text-blue-200 font-medium text-xs sm:text-sm md:text-base">{stat.label}</div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-8 sm:mb-12"
          >
            <span className="text-blue-600 font-semibold text-xs sm:text-sm uppercase tracking-wider">Our Journey</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-3 sm:mb-4">
              Company Milestones
            </h2>
          </motion.div>
          <div className="relative">
            {/* Timeline line - only on medium screens and up */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-100 hidden md:block" />
            {/* Mobile timeline line */}
            <div className="absolute left-4 top-0 h-full w-0.5 bg-blue-100 md:hidden" />
            <div className="space-y-4 sm:space-y-6 md:space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-start md:items-center gap-4 sm:gap-6 md:gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Mobile dot */}
                  <div className="w-3 h-3 bg-blue-600 rounded-full z-10 flex-shrink-0 mt-2 md:hidden" />
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <Card className="inline-block rounded-lg sm:rounded-xl border-0 shadow-md w-full md:w-auto">
                      <div className="text-blue-600 font-bold text-base sm:text-lg md:text-xl mb-1">{milestone.year}</div>
                      <div className="font-semibold text-gray-800 mb-1 sm:mb-2 text-sm sm:text-base">{milestone.title}</div>
                      <div className="text-gray-600 text-xs sm:text-sm">{milestone.description}</div>
                    </Card>
                  </div>
                  {/* Desktop dot */}
                  <div className="w-4 h-4 bg-blue-600 rounded-full z-10 hidden md:block flex-shrink-0" />
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-8 sm:mb-12"
          >
            <span className="text-blue-600 font-semibold text-xs sm:text-sm uppercase tracking-wider">Why Us</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-3 sm:mb-4">
              Why Choose {companyInfo.shortName}?
            </h2>
          </motion.div>
          <Row gutter={[16, 16]}>
            {whyChooseUs.slice(0, 4).map((item, index) => (
              <Col xs={12} sm={12} lg={6} key={item.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full text-center rounded-lg sm:rounded-xl border-0 shadow-md hover:shadow-lg transition-shadow">
                    <div className="w-10 h-10 sm:w-14 sm:h-14 bg-blue-100 rounded-lg sm:rounded-xl flex items-center justify-center text-lg sm:text-2xl text-blue-600 mx-auto mb-3 sm:mb-4">
                      <CheckCircleOutlined />
                    </div>
                    <h3 className="text-sm sm:text-lg font-semibold text-gray-800 mb-1 sm:mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-xs sm:text-sm line-clamp-3">{item.description}</p>
                  </Card>
                </motion.div>
              </Col>
            ))}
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
              Partner with Us for Clean Water Solutions
            </h2>
            <p className="text-blue-100 mb-4 sm:mb-6 max-w-xl mx-auto text-sm sm:text-base px-4">
              Join 500+ satisfied clients who trust {companyInfo.shortName} for their water purification needs.
            </p>
            <Link to="/contact">
              <Button size="large" className="w-full sm:w-auto h-11 sm:h-12 px-6 sm:px-8 bg-white text-blue-600 hover:bg-gray-100 border-none font-semibold">
                Get in Touch
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
