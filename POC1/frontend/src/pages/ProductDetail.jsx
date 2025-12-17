import { useParams, Link } from 'react-router-dom';
import { Row, Col, Card, Button, Tabs, Table, Tag } from 'antd';
import { motion } from 'framer-motion';
import {
  ArrowRightOutlined,
  CheckCircleOutlined,
  PhoneOutlined,
  SafetyCertificateOutlined,
  ThunderboltOutlined,
  ToolOutlined,
  HeartOutlined,
  RocketOutlined,
  SettingOutlined,
  TrophyOutlined,
  FilterOutlined,
  ExperimentOutlined,
  ApiOutlined,
} from '@ant-design/icons';
import { products, companyInfo, services } from '../data/siteData';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
          <Link to="/products">
            <Button type="primary">Back to Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  const specificationData = Object.entries(product.specifications).map(([key, value], index) => ({
    key: index,
    specification: key,
    value: value,
  }));

  const specificationColumns = [
    { title: 'Specification', dataIndex: 'specification', key: 'specification', className: 'font-semibold text-gray-700' },
    { title: 'Details', dataIndex: 'value', key: 'value', className: 'text-gray-600' },
  ];

  const BenefitIcon = ({ index }) => {
    const icons = [
      SafetyCertificateOutlined,
      ThunderboltOutlined,
      HeartOutlined,
      ToolOutlined,
      RocketOutlined,
      SettingOutlined,
      TrophyOutlined,
    ];
    const Icon = icons[index % icons.length];
    return <Icon />;
  };

  const StageIcon = ({ index }) => {
    const icons = [FilterOutlined, ExperimentOutlined, ApiOutlined, CheckCircleOutlined];
    const Icon = icons[index % icons.length];
    return <Icon />;
  };

  const tabItems = [
    {
      key: 'features',
      label: 'Key Features',
      children: (
        <div className="py-6">
          <Row gutter={[16, 16]}>
            {product.features.map((feature, index) => (
              <Col xs={24} md={12} key={index}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-50 to-transparent rounded-lg border-l-4 border-blue-500"
                >
                  <CheckCircleOutlined className="text-blue-600 text-lg mt-0.5" />
                  <span className="text-gray-700 font-medium">{feature}</span>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      ),
    },
    {
      key: 'specifications',
      label: 'Technical Specifications',
      children: (
        <div className="py-6">
          <Table
            columns={specificationColumns}
            dataSource={specificationData}
            pagination={false}
            className="rounded-lg overflow-hidden specification-table"
            rowClassName={(_, index) => index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
          />
          {product.disclaimer && (
            <p className="text-sm text-gray-500 mt-4 italic">{product.disclaimer}</p>
          )}
        </div>
      ),
    },
    {
      key: 'applications',
      label: 'Suitable For',
      children: (
        <div className="py-6">
          <Row gutter={[16, 16]}>
            {product.suitableFor.map((item, index) => (
              <Col xs={24} sm={12} md={8} key={index}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-50 to-transparent rounded-lg border border-green-100 hover:shadow-md transition-all"
                >
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                    <CheckCircleOutlined />
                  </div>
                  <span className="font-semibold text-gray-800">{item}</span>
                </motion.div>
              </Col>
            ))}
          </Row>
          {product.bestFitDescription && (
            <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-gray-700 font-medium leading-relaxed">{product.bestFitDescription}</p>
            </div>
          )}
        </div>
      ),
    },
    ...(product.benefits ? [{
      key: 'benefits',
      label: 'Benefits',
      children: (
        <div className="py-6">
          <Row gutter={[24, 24]}>
            {product.benefits.map((benefit, index) => (
              <Col xs={24} md={12} lg={8} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="h-full p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-xl mb-4">
                    <BenefitIcon index={index} />
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">{benefit.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      ),
    }] : []),
    ...(product.operationalBenefits ? [{
      key: 'operational-benefits',
      label: 'Operational Benefits',
      children: (
        <div className="py-6">
          <Row gutter={[16, 16]}>
            {product.operationalBenefits.map((benefit, index) => (
              <Col xs={24} md={12} key={index}>
                <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                  <CheckCircleOutlined className="text-green-600 text-lg mt-0.5" />
                  <span className="text-gray-700 font-medium">{benefit}</span>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      ),
    }] : []),
  ];

  const otherProducts = products.filter((p) => p.id !== id);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0077B6] to-[#023E8A] text-white py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <span className="block text-cyan-300 font-medium mb-2">{product.category}</span>
            <h1 className="text-3xl md:text-5xl font-bold mb-3">{product.name}</h1>
            {product.tagline && (
              <p className="text-xl text-cyan-200 font-medium">{product.tagline}</p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <Row gutter={[48, 48]}>
            {/* Product Image */}
            <Col xs={24} lg={10}>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
              >
                <div className="sticky top-24">
                  <div className="relative bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-auto rounded-xl shadow-lg"
                    />
                    {product.badge && (
                      <Tag color="blue" className="absolute top-4 left-4 text-sm px-3 py-1">
                        {product.badge}
                      </Tag>
                    )}
                  </div>

                  {/* Application Tags */}
                  {product.applicationTags && (
                    <div className="mt-6">
                      <p className="text-sm text-gray-500 mb-3">Related Applications:</p>
                      <div className="flex flex-wrap gap-2">
                        {product.applicationTags.map((tag, index) => (
                          <Tag key={index} color="blue" className="px-3 py-1 text-sm">
                            {tag}
                          </Tag>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </Col>

            {/* Product Info */}
            <Col xs={24} lg={14}>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-2xl font-bold text-blue-600">{product.capacity}</span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    In Stock
                  </span>
                </div>

                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  {product.overview}
                </p>

                {/* Detailed Description */}
                {product.detailedDescription && (
                  <div className="mb-6 p-6 bg-gray-50 rounded-xl border-l-4 border-blue-500">
                    <h3 className="font-bold text-gray-800 mb-3">How It Works</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {product.detailedDescription}
                    </p>
                  </div>
                )}

                {/* Technology Highlight */}
                {product.technologyHighlight && (
                  <div className="mb-6 p-6 bg-blue-50 rounded-xl">
                    <h3 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
                      <ThunderboltOutlined /> Technology Highlight
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {product.technologyHighlight}
                    </p>
                  </div>
                )}

                {/* Quick Specs */}
                <div className="bg-gray-50 rounded-xl p-6 mb-8">
                  <h3 className="font-semibold text-gray-800 mb-4">Quick Specifications</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(product.specifications).slice(0, 6).map(([key, value]) => (
                      <div key={key} className="p-3 bg-white rounded-lg">
                        <div className="text-sm text-gray-500">{key}</div>
                        <div className="font-semibold text-gray-800">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4 mb-8">
                  <Link to="/contact">
                    <Button type="primary" size="large" className="h-14 px-8 bg-blue-600 hover:bg-blue-700 font-semibold">
                      Get Free Quote
                      <ArrowRightOutlined />
                    </Button>
                  </Link>
                  <a href={`tel:${companyInfo.phone}`}>
                    <Button size="large" className="h-14 px-8 font-semibold">
                      <PhoneOutlined />
                      Call Now
                    </Button>
                  </a>
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap gap-4">
                  {['ISO Certified', 'PAN India Service', '1 Year Warranty', 'Free Installation'].map((badge) => (
                    <div key={badge} className="flex items-center gap-2 text-sm text-gray-600 bg-gray-100 px-3 py-2 rounded-full">
                      <CheckCircleOutlined className="text-green-500" />
                      {badge}
                    </div>
                  ))}
                </div>
              </motion.div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Purification Stages */}
      {product.purificationStages && (
        <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                {product.purificationStages.length}-Stage {product.category === 'Water Softener' ? 'Softening' : 'Purification'} Process
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our advanced multi-stage {product.category === 'Water Softener' ? 'softening' : 'purification'} ensures the highest quality water output
              </p>
            </motion.div>

            <div className={`grid grid-cols-1 gap-8 ${product.purificationStages.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
              {product.purificationStages.map((stage, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative"
                >
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all h-full">
                    <div className="absolute -top-4 left-8 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-2xl mb-4">
                      <StageIcon index={index} />
                    </div>
                    <h3 className="font-bold text-xl text-gray-800 mb-3">{stage.name}</h3>
                    <p className="text-gray-600 leading-relaxed">{stage.description}</p>
                  </div>
                  {index < product.purificationStages.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                      <ArrowRightOutlined className="text-2xl text-blue-400" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Detailed Tabs */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <Card className="rounded-2xl border-0 shadow-lg">
              <Tabs items={tabItems} size="large" className="product-tabs" />
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Maintenance & Service */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              Maintenance & Service
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our systems are designed for minimal maintenance. We provide comprehensive support.
            </p>
          </motion.div>
          <Row gutter={[24, 24]}>
            {services.slice(0, 4).map((service, index) => (
              <Col xs={24} sm={12} md={6} key={service.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all"
                >
                  <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-xl text-blue-600 mx-auto mb-4">
                    <CheckCircleOutlined />
                  </div>
                  <h4 className="font-semibold text-gray-800">{service.title}</h4>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Other Products */}
      {otherProducts.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                Other Products
              </h2>
            </motion.div>
            <Row gutter={[24, 24]}>
              {otherProducts.map((p) => (
                <Col xs={24} md={12} key={p.id}>
                  <Link to={`/products/${p.id}`}>
                    <Card
                      hoverable
                      className="rounded-xl border-0 shadow-md hover:shadow-xl transition-all"
                    >
                      <div className="flex gap-4">
                        <div className="w-32 h-32 bg-blue-50 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-grow">
                          <span className="text-blue-600 text-sm">{p.category}</span>
                          <h4 className="font-bold text-gray-800 mb-1">{p.shortName}</h4>
                          <p className="text-sm text-gray-500 mb-2">{p.capacity}</p>
                          <span className="text-blue-600 text-sm font-medium flex items-center gap-1">
                            View Details <ArrowRightOutlined />
                          </span>
                        </div>
                      </div>
                    </Card>
                  </Link>
                </Col>
              ))}
            </Row>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#0077B6] to-[#023E8A]">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center text-white"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Interested in {product.shortName}?
            </h2>
            <p className="text-blue-100 mb-6 max-w-xl mx-auto">
              Contact us today for the best price and expert guidance for your water purification needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact">
                <Button size="large" className="h-12 px-8 bg-white text-blue-600 hover:bg-gray-100 border-none font-semibold">
                  Get Free Quote
                </Button>
              </Link>
              <a href={`tel:${companyInfo.phone}`}>
                <Button size="large" ghost className="h-12 px-8 border-white text-white hover:bg-white hover:text-blue-600 font-semibold">
                  <PhoneOutlined /> {companyInfo.phone}
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
