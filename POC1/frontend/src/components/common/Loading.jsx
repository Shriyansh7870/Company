import { Spin } from 'antd';

const Loading = ({ size = 'large', tip = 'Loading...' }) => {
  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <Spin size={size} tip={tip} />
    </div>
  );
};

export default Loading;
