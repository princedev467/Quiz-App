import React, { useState } from 'react';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';
import { Button, Layout, Menu, theme } from 'antd';
import CategoryIcon from '@mui/icons-material/Category';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AppsIcon from '@mui/icons-material/Apps';
import FoundationIcon from '@mui/icons-material/Foundation';
import QuizIcon from '@mui/icons-material/Quiz';
import { Outlet, useNavigate } from 'react-router-dom';


const { Header, Sider, Content } = Layout;

function layout({ children }) {
     const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

 const navigate=useNavigate()
  
  const listBox = [
     {icon:<DashboardIcon  />,label:'Dashboard',to:'/admin/Dashboard'},
    {icon:<CategoryIcon  />,label:'Category',to:'/admin/category'},
    {icon:<FoundationIcon  />,label:'Course',to:'/admin/course'},
    {icon:<AppsIcon  />,label:'section',to:'/admin/section'},
    {icon:<QuizIcon  />,label:'quiz',to:'/admin/quiz'}
   

  ]

    const menuItems = listBox.map((item) => ({
    key: item.to,          // important: key = route
    icon: item.icon,
    label: item.label,
  }));

    return (
        <Layout>
      <Sider trigger={null} collapsible collapsed={collapsed}>
        <div className="demo-logo-vertical" />
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={['1']}
          items={menuItems}
           onClick={({ key }) => {
            navigate(key);
          }}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: '16px',
              width: 64,
              height: 64,
            }}
          />
        </Header>
        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        
        >
            <Outlet />
        </Content>
      </Layout>
    </Layout>
    );
}

export default layout;