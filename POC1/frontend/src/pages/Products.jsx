import { Link } from 'react-router-dom';
import { Row, Col, Card, Button } from 'antd';
import { motion } from 'framer-motion';
import { ArrowRightOutlined } from '@ant-design/icons';
import { products, companyInfo } from '../data/siteData';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const Products = () => {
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
              Our Products
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-blue-200 max-w-2xl">
              Explore our range of commercial and industrial RO water purification systems designed for various capacities and applications.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-10 sm:py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <Row gutter={[16, 16]}>
              {products.map((product) => (
                <Col xs={24} sm={12} lg={8} key={product.id}>
                  <motion.div variants={fadeInUp}>
                    <Card
                      hoverable
                      className="h-full overflow-hidden rounded-xl sm:rounded-2xl border-0 shadow-lg hover:shadow-2xl transition-all duration-300"
                      cover={
                        <div className="relative h-48 sm:h-60 md:h-72 bg-gray-50 overflow-hidden">
                          <img
                            alt={product.name}
                            src={product.image}
                            className="w-full h-full object-contain p-2 transition-transform duration-500 hover:scale-110"
                          />
                          {product.badge && (
                            <span className="absolute top-3 left-3 sm:top-4 sm:left-4 px-2 sm:px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                              {product.badge}
                            </span>
                          )}
                        </div>
                      }
                    >
                      <div className="p-1 sm:p-2">
                        <span className="text-blue-600 text-xs sm:text-sm font-medium">{product.category}</span>
                        <h3 className="text-lg sm:text-xl font-bold text-gray-800 mt-1 mb-2 sm:mb-3">{product.name}</h3>
                        <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-3">{product.overview}</p>

                        <div className="border-t pt-3 sm:pt-4 mb-3 sm:mb-4">
                          <div className="flex justify-between text-xs sm:text-sm">
                            <span className="text-gray-500">Capacity</span>
                            <span className="font-semibold text-gray-800">{product.capacity}</span>
                          </div>
                        </div>

                        <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2 xs:gap-0">
                          <span className="text-blue-600 font-medium text-sm sm:text-base">{product.price}</span>
                          <Link to={`/products/${product.id}`} className="w-full xs:w-auto">
                            <Button type="primary" className="w-full xs:w-auto bg-blue-600 hover:bg-blue-700 text-sm">
                              View Details
                              <ArrowRightOutlined />
                            </Button>
                          </Link>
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
              Need Help Choosing the Right Product?
            </h2>
            <p className="text-blue-100 mb-4 sm:mb-6 max-w-xl mx-auto text-sm sm:text-base px-4">
              Our experts will help you select the perfect water purification system based on your requirements.
            </p>
            <Link to="/contact">
              <Button size="large" className="w-full sm:w-auto h-11 sm:h-12 px-6 sm:px-8 bg-white text-blue-600 hover:bg-gray-100 border-none font-semibold">
                Contact Our Experts
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Products;
