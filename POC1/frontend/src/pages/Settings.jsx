import { Card, Button, message } from 'antd';
import { motion } from 'framer-motion';
import { ReloadOutlined, SaveOutlined, BgColorsOutlined } from '@ant-design/icons';
import { useTheme } from '../context/ThemeContext';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Settings = () => {
  const { colors, updateColor, resetColors, defaultColors } = useTheme();

  const colorFields = [
    { key: 'primary', label: 'Primary Color', description: 'Main brand color - Header background' },
    { key: 'secondary', label: 'Secondary Color', description: 'Accent elements and icons' },
    { key: 'accent', label: 'Accent Color', description: 'Light backgrounds and highlights' },
    { key: 'ctaButton', label: 'CTA Button', description: 'Call-to-action button color' },
    { key: 'dark', label: 'Dark Color', description: 'Footer and dark sections' },
    { key: 'highlight', label: 'Highlight Color', description: 'Hover states and emphasis' },
    { key: 'light', label: 'Light Background', description: 'Light section backgrounds' },
    { key: 'text', label: 'Text Color', description: 'Main body text color' },
  ];

  const handleReset = () => {
    resetColors();
    message.success('Colors reset to default!');
  };

  const handleSave = () => {
    message.success('Colors saved successfully!');
  };

  return (
    <div>
      {/* Page Header */}
      <section
        className="py-16"
        style={{ background: `linear-gradient(135deg, ${colors.dark} 0%, ${colors.primary} 100%)` }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <BgColorsOutlined className="text-5xl mb-4" style={{ color: colors.accent }} />
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Site Configuration
            </h1>
            <p style={{ color: colors.accent }} className="text-lg">
              Customize your website color scheme
            </p>
          </motion.div>
        </div>
      </section>

      {/* Settings Content */}
      <section className="py-12" style={{ backgroundColor: colors.light }}>
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <Card className="max-w-4xl mx-auto rounded-2xl shadow-xl border-0">
              <h2 className="text-2xl font-bold mb-8" style={{ color: colors.text }}>
                Color Settings
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {colorFields.map((field) => (
                  <div
                    key={field.key}
                    className="p-4 rounded-xl border transition-all duration-300 hover:shadow-md"
                    style={{ borderColor: colors.accent, backgroundColor: colors.white }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-grow">
                        <label className="block font-semibold mb-1" style={{ color: colors.text }}>
                          {field.label}
                        </label>
                        <p className="text-sm text-gray-500">{field.description}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={colors[field.key]}
                          onChange={(e) => updateColor(field.key, e.target.value)}
                          className="w-12 h-12 rounded-lg cursor-pointer border-2 shadow-sm"
                          style={{ borderColor: colors.accent }}
                        />
                      </div>
                    </div>
                    <div className="mt-2">
                      <input
                        type="text"
                        value={colors[field.key]}
                        onChange={(e) => updateColor(field.key, e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg text-sm font-mono uppercase"
                        style={{ borderColor: colors.accent }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Preview Section */}
              <div className="mt-10 p-6 rounded-xl" style={{ backgroundColor: colors.accent }}>
                <h3 className="font-bold text-lg mb-6" style={{ color: colors.text }}>Live Preview</h3>

                {/* Header Preview */}
                <div className="mb-4">
                  <p className="text-sm text-gray-500 mb-2">Header</p>
                  <div className="p-4 rounded-lg text-white flex items-center justify-between" style={{ backgroundColor: colors.primary }}>
                    <span className="font-semibold">Purifier India</span>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 rounded text-sm" style={{ backgroundColor: colors.ctaButton }}>
                        Get Quote
                      </span>
                    </div>
                  </div>
                </div>

                {/* Section Preview */}
                <div className="mb-4">
                  <p className="text-sm text-gray-500 mb-2">Content Section</p>
                  <div className="p-4 rounded-lg" style={{ backgroundColor: colors.light }}>
                    <h4 style={{ color: colors.primary }} className="font-semibold text-sm uppercase">Section Title</h4>
                    <h3 style={{ color: colors.text }} className="text-xl font-bold mt-1">Main Heading</h3>
                    <p className="text-gray-600 text-sm mt-2">This is how your content will look with the selected colors.</p>
                  </div>
                </div>

                {/* Buttons Preview */}
                <div className="mb-4">
                  <p className="text-sm text-gray-500 mb-2">Buttons</p>
                  <div className="flex flex-wrap gap-3">
                    <Button size="large" style={{ backgroundColor: colors.primary, color: 'white', borderColor: colors.primary }}>
                      Primary Button
                    </Button>
                    <Button size="large" style={{ backgroundColor: colors.ctaButton, color: 'white', borderColor: colors.ctaButton }}>
                      CTA Button
                    </Button>
                    <Button size="large" style={{ backgroundColor: colors.secondary, color: 'white', borderColor: colors.secondary }}>
                      Secondary Button
                    </Button>
                    <Button size="large" style={{ borderColor: colors.primary, color: colors.primary }}>
                      Outline Button
                    </Button>
                  </div>
                </div>

                {/* Footer Preview */}
                <div>
                  <p className="text-sm text-gray-500 mb-2">Footer</p>
                  <div className="p-4 rounded-lg text-white" style={{ backgroundColor: colors.dark }}>
                    <span className="text-gray-400">Footer with dark background</span>
                    <span className="ml-4" style={{ color: colors.secondary }}>Accent text</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Button
                  size="large"
                  icon={<ReloadOutlined />}
                  onClick={handleReset}
                  className="flex-1 h-12"
                >
                  Reset to Default
                </Button>
                <Button
                  type="primary"
                  size="large"
                  icon={<SaveOutlined />}
                  onClick={handleSave}
                  className="flex-1 h-12"
                  style={{ backgroundColor: colors.ctaButton }}
                >
                  Save Changes
                </Button>
              </div>

              {/* Default Colors Reference */}
              <div className="mt-8 p-6 rounded-xl" style={{ backgroundColor: colors.light }}>
                <h4 className="font-semibold mb-4" style={{ color: colors.text }}>Default Color Palette</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {Object.entries(defaultColors).map(([key, value]) => (
                    <div key={key} className="flex items-center gap-2">
                      <div
                        className="w-6 h-6 rounded-full border shadow-sm"
                        style={{ backgroundColor: value }}
                      />
                      <div>
                        <p className="text-xs font-medium capitalize">{key}</p>
                        <code className="text-xs text-gray-500">{value}</code>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Settings;
