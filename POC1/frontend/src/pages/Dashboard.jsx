import { Row, Col, Card, Statistic, Typography } from 'antd';
import {
  UserOutlined,
  TeamOutlined,
  FileOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import { useAuth } from '../hooks/useAuth';

const { Title, Paragraph } = Typography;

const Dashboard = () => {
  const { user } = useAuth();

  const stats = [
    {
      title: 'Total Users',
      value: 1234,
      icon: <TeamOutlined className="text-blue-500" />,
      color: 'bg-blue-50',
    },
    {
      title: 'Active Projects',
      value: 56,
      icon: <FileOutlined className="text-green-500" />,
      color: 'bg-green-50',
    },
    {
      title: 'Completed Tasks',
      value: 892,
      icon: <CheckCircleOutlined className="text-purple-500" />,
      color: 'bg-purple-50',
    },
    {
      title: 'Team Members',
      value: 12,
      icon: <UserOutlined className="text-orange-500" />,
      color: 'bg-orange-50',
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <Title level={2} className="!mb-1">
          Welcome back, {user?.name}!
        </Title>
        <Paragraph type="secondary">
          Here's what's happening with your projects today.
        </Paragraph>
      </div>

      <Row gutter={[16, 16]}>
        {stats.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card className="card-shadow">
              <div className="flex items-center">
                <div
                  className={`p-3 rounded-lg mr-4 ${stat.color}`}
                >
                  <span className="text-2xl">{stat.icon}</span>
                </div>
                <Statistic title={stat.title} value={stat.value} />
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]} className="mt-6">
        <Col xs={24} lg={16}>
          <Card title="Recent Activity" className="card-shadow">
            <div className="space-y-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="flex items-center p-3 bg-gray-50 rounded-lg"
                >
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <UserOutlined className="text-blue-500" />
                  </div>
                  <div>
                    <p className="font-medium mb-0">Activity Item {item}</p>
                    <p className="text-sm text-gray-500 mb-0">
                      Description of activity {item}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Quick Actions" className="card-shadow">
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors">
                <p className="font-medium text-blue-700 mb-0">Create New Project</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition-colors">
                <p className="font-medium text-green-700 mb-0">Add Team Member</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg cursor-pointer hover:bg-purple-100 transition-colors">
                <p className="font-medium text-purple-700 mb-0">View Reports</p>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
