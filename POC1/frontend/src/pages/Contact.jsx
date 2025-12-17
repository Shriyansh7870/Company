import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Row, Col, Card, Button, Form, Input, Select, message } from 'antd';
import { motion } from 'framer-motion';
import {
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  ClockCircleOutlined,
  SendOutlined,
  WhatsAppOutlined,
} from '@ant-design/icons';
import { companyInfo, products } from '../data/siteData';

const { TextArea } = Input;
const { Option } = Select;

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Contact = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    setLoading(true);

    // Get product name from products array
    const selectedProduct = products.find(p => p.id === values.product);
    const productName = selectedProduct ? selectedProduct.name : (values.product || 'Not specified');

    // Create clean plain text email
    const formattedMessage = `
════════════════════════════════════════
🚰 NEW QUOTE REQUEST - PURIFIER INDIA
════════════════════════════════════════

📋 CUSTOMER DETAILS
────────────────────────────────────────
👤 Name:          ${values.name}
📞 Phone:         ${values.phone}
✉️ Email:         ${values.email}
🏢 Organization:  ${values.organization || 'Not provided'}
🛒 Product:       ${productName}

💬 MESSAGE
────────────────────────────────────────
${values.message}

────────────────────────────────────────
📅 Submitted: ${new Date().toLocaleString('en-IN', { dateStyle: 'full', timeStyle: 'short' })}
🌐 Source: Purifier India Website
════════════════════════════════════════
    `.trim();

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: 'a6d8a244-f6b0-4646-b491-a72b630760c2',
          to_email: 'shriyansh7870@gmail.com',
          subject: `🚰 New Quote Request - ${productName} | ${values.name}`,
          from_name: values.name,
          replyto: values.email,
          message: formattedMessage,
        }),
      });

      const data = await response.json();

      if (data.success) {
        message.success('Thank you for your inquiry! We will contact you within 24 hours.');
        form.resetFields();
      } else {
        message.error('Something went wrong. Please try again or contact us directly.');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      message.error('Failed to send message. Please try again later.');
    }
    setLoading(false);
  };

  const contactInfo = [
    {
      icon: <PhoneOutlined />,
      title: 'Phone',
      content: companyInfo.phone,
      link: `tel:${companyInfo.phone}`,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: <MailOutlined />,
      title: 'Email',
      content: companyInfo.email,
      link: `mailto:${companyInfo.email}`,
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: <EnvironmentOutlined />,
      title: 'Address',
      content: companyInfo.address,
      link: '#',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: <ClockCircleOutlined />,
      title: 'Working Hours',
      content: companyInfo.workingHours,
      link: '#',
      color: 'bg-orange-100 text-orange-600',
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 p-6">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4">
              Contact Us
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-blue-200 max-w-2xl">
              Get in touch with us for the best water purification solutions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-8 sm:py-10 md:py-12 bg-white">
        <div className="container mx-auto px-4">
          <Row gutter={[12, 12]} className="-mt-12 sm:-mt-16 md:-mt-20">
            {contactInfo.map((info, index) => (
              <Col xs={12} sm={12} lg={6} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <a href={info.link}>
                    <Card className="h-full text-center rounded-xl sm:rounded-2xl border-0 shadow-lg hover:shadow-xl transition-all">
                      <div className={`w-10 h-10 sm:w-12 md:w-16 sm:h-12 md:h-16 ${info.color} rounded-xl sm:rounded-2xl flex items-center justify-center text-xl sm:text-2xl md:text-3xl mx-auto mb-2 sm:mb-3 md:mb-4`}>
                        {info.icon}
                      </div>
                      <h3 className="font-semibold text-gray-800 mb-1 sm:mb-2 text-sm sm:text-base">{info.title}</h3>
                      <p className="text-gray-600 text-xs sm:text-sm truncate">{info.content}</p>
                    </Card>
                  </a>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-10 sm:py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <Row gutter={[24, 24]}>
            {/* Contact Form */}
            <Col xs={24} lg={12}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <Card className="rounded-xl sm:rounded-2xl border-0 shadow-lg">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">Get Free Quote</h2>
                  <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">
                    Fill out the form below and our team will contact you within 24 hours.
                  </p>

                  <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSubmit}
                    size="large"
                  >
                    <Row gutter={[12, 0]}>
                      <Col xs={24} md={12}>
                        <Form.Item
                          name="name"
                          label={<span className="text-sm sm:text-base">Full Name</span>}
                          rules={[{ required: true, message: 'Please enter your name' }]}
                        >
                          <Input placeholder="Your Name" className="!text-base" />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={12}>
                        <Form.Item
                          name="phone"
                          label={<span className="text-sm sm:text-base">Phone Number</span>}
                          rules={[{ required: true, message: 'Please enter your phone number' }]}
                        >
                          <Input placeholder="+91 98765 43210" className="!text-base" />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Form.Item
                      name="email"
                      label={<span className="text-sm sm:text-base">Email Address</span>}
                      rules={[
                        { required: true, message: 'Please enter your email' },
                        { type: 'email', message: 'Please enter a valid email' },
                      ]}
                    >
                      <Input placeholder="your@email.com" className="!text-base" />
                    </Form.Item>

                    <Form.Item
                      name="organization"
                      label={<span className="text-sm sm:text-base">Organization / Company</span>}
                    >
                      <Input placeholder="Company Name" className="!text-base" />
                    </Form.Item>

                    <Form.Item
                      name="product"
                      label={<span className="text-sm sm:text-base">Interested In</span>}
                    >
                      <Select placeholder="Select a product" className="!text-base">
                        {products.map((product) => (
                          <Option key={product.id} value={product.id}>
                            {product.name}
                          </Option>
                        ))}
                        <Option value="other">Other / Custom Requirement</Option>
                      </Select>
                    </Form.Item>

                    <Form.Item
                      name="message"
                      label={<span className="text-sm sm:text-base">Your Message</span>}
                      rules={[{ required: true, message: 'Please enter your message' }]}
                    >
                      <TextArea
                        rows={3}
                        placeholder="Tell us about your requirements..."
                        className="!text-base"
                      />
                    </Form.Item>

                    <Form.Item>
                      <Button
                        type="primary"
                        htmlType="submit"
                        loading={loading}
                        block
                        className="h-11 sm:h-12 bg-blue-600 hover:bg-blue-700 font-semibold"
                      >
                        <SendOutlined />
                        Send Inquiry
                      </Button>
                    </Form.Item>
                  </Form>
                </Card>
              </motion.div>
            </Col>

            {/* Map & Additional Info */}
            <Col xs={24} lg={12}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="space-y-4 sm:space-y-6"
              >
                {/* Map */}
                <Card className="rounded-xl sm:rounded-2xl border-0 shadow-lg overflow-hidden p-0">
                  <div className="h-48 sm:h-60 md:h-72 bg-gray-200">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14015.542693455705!2d77.04543!3d28.6165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d04b3c0000001%3A0x22e7fd7f1b4a2df4!2sUttam%20Nagar%2C%20Delhi%2C%20110059!5e0!3m2!1sen!2sin!4v1702900000000!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Location Map"
                    />
                  </div>
                </Card>

                {/* Quick Contact */}
                <Card className="rounded-xl sm:rounded-2xl border-0 shadow-lg">
                  <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-3 sm:mb-4">Quick Contact</h3>
                  <div className="space-y-3 sm:space-y-4">
                    <a
                      href={`tel:${companyInfo.phone}`}
                      className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-blue-50 rounded-lg sm:rounded-xl hover:bg-blue-100 active:bg-blue-200 transition-colors"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-lg sm:text-xl flex-shrink-0">
                        <PhoneOutlined />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm text-gray-500">Call Us</div>
                        <div className="font-semibold text-gray-800 text-sm sm:text-base truncate">{companyInfo.phone}</div>
                      </div>
                    </a>

                    <a
                      href={`https://wa.me/${companyInfo.phone.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-green-50 rounded-lg sm:rounded-xl hover:bg-green-100 active:bg-green-200 transition-colors"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-600 rounded-full flex items-center justify-center text-white text-lg sm:text-xl flex-shrink-0">
                        <WhatsAppOutlined />
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm text-gray-500">WhatsApp</div>
                        <div className="font-semibold text-gray-800 text-sm sm:text-base">Chat with us</div>
                      </div>
                    </a>

                    <a
                      href={`mailto:${companyInfo.email}`}
                      className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-purple-50 rounded-lg sm:rounded-xl hover:bg-purple-100 active:bg-purple-200 transition-colors"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-600 rounded-full flex items-center justify-center text-white text-lg sm:text-xl flex-shrink-0">
                        <MailOutlined />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm text-gray-500">Email Us</div>
                        <div className="font-semibold text-gray-800 text-sm sm:text-base truncate">{companyInfo.email}</div>
                      </div>
                    </a>
                  </div>
                </Card>
              </motion.div>
            </Col>
          </Row>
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
              Ready to Get Started?
            </h2>
            <p className="text-blue-100 mb-4 sm:mb-6 max-w-xl mx-auto text-sm sm:text-base px-4">
              Contact us today for the best price and expert guidance for your water purification needs.
            </p>
            <p className="text-xl sm:text-2xl font-bold mb-2">{companyInfo.phone}</p>
            <p className="text-blue-200 text-sm sm:text-base hidden sm:block">Clean Water | Advanced Technology | Reliable Service</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
