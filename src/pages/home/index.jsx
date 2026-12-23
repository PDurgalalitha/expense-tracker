import { useState } from 'react';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import PersonIcon from '@mui/icons-material/Person';
import Dashboard from '../dashboard';
import Transactions from '../transactions';
import Profile from '../profile';
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Header from '../../commonComponents/header';

const menuItems = [
  {
    title: 'Dashboard',
    icon: <DashboardIcon />,
    component: <Dashboard />
  },
  {
    title: 'Transactions',
    icon: <ReceiptLongIcon />,
    component: <Transactions />
  },
  {
    title: 'Profile',
    icon: <PersonIcon />,
    component: <Profile />
  }
];
const drawerWidth = 240;

const Main = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create('margin', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: `-${drawerWidth}px`,
    variants: [
      {
        props: ({ open }) => open,
        style: {
          transition: theme.transitions.create('margin', {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
          }),
          marginLeft: 0,
        },
      },
    ],
  }),
);



const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
  justifyContent: 'flex-end',
}));

export default function Home() {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
    const [activePage, setActivePage] = useState('Dashboard');

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };


  const selectedItem = menuItems.find(
    (item) => item.title === activePage
  );

  const handleNavigation = (page) => {
    setActivePage(page);
  };
  return (
    <Box sx={{ display: 'flex' }}>
      
      <Header open={open} handleDrawerOpen={handleDrawerOpen} isShowIcon={true} />
      <Drawer
        variant="persistent"
        anchor="left"
        open={open}
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            fontStyle:'italic',
            fontSize: '16px',
            padding:'0px 8px',
            color:'#fff',
            backgroundColor:'#6A795D',
            width: drawerWidth,
            boxSizing: 'border-box'
          }
        }}
      >
        <DrawerHeader>
          <IconButton aria-label="close drawer" sx={{color:'#fff'}} onClick={handleDrawerClose}>
            {theme.direction === 'ltr' ? <ChevronLeftIcon /> : <ChevronRightIcon />}
          </IconButton>
        </DrawerHeader>
        <Divider />
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.title}
                sx={{
                    borderRadius: 4,
                    backgroundColor: activePage === item.title ? '#D9D28B' : '#6A795D',
                    // padding:'0px 2px'
                }}
            disablePadding>
              <ListItemButton
                selected={activePage === item.title}
                onClick={() => handleNavigation(item.title)}
              >
                <ListItemIcon sx={{color:'#fff'}}>
                  {item.icon}
                </ListItemIcon>

                <ListItemText primary={item.title} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
       
        
      </Drawer>
      <Main open={open}>
        <DrawerHeader />
        <div>{selectedItem.component}</div>
      </Main>
    </Box>
  );
}