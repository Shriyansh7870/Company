import { Outlet } from 'react-router-dom';
import { Layout, Typography } from 'antd';

const { Content } = Layout;
const { Title } = Typography;

const AuthLayout = () => {
  return (
    <Layout className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
      <Content className="flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Title level={2} className="!text-white !mb-2">
              POC1 Application
            </Title>
            <p className="text-white/80">Welcome to our platform</p>
          </div>
          <div className="bg-white rounded-lg shadow-xl p-8">
            <Outlet />
          </div>
        </div>
      </Content>
    </Layout>
  );
};

export default AuthLayout;
