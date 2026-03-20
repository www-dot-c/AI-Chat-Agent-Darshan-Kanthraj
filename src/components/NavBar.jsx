import IconButton from '@mui/material/IconButton';
import Tooltip    from '@mui/material/Tooltip';

import DescriptionOutlinedIcon    from '@mui/icons-material/DescriptionOutlined';
import ChatBubbleOutlineIcon      from '@mui/icons-material/ChatBubbleOutline';
import CheckBoxOutlinedIcon       from '@mui/icons-material/CheckBoxOutlined';
import AccessTimeIcon             from '@mui/icons-material/AccessTime';
import PeopleOutlineIcon          from '@mui/icons-material/PeopleOutline';
import PersonOutlineIcon          from '@mui/icons-material/PersonOutline';
import PowerSettingsNewIcon       from '@mui/icons-material/PowerSettingsNew';
import ChevronLeftIcon            from '@mui/icons-material/ChevronLeft';
import SettingsOutlinedIcon       from '@mui/icons-material/SettingsOutlined';

import { useChatContext } from '../context/ChatContext';

const navItems = [
  { id: 'docs',    icon: <DescriptionOutlinedIcon fontSize="small" />,  label: 'Documents' },
  { id: 'chat',    icon: <ChatBubbleOutlineIcon   fontSize="small" />,  label: 'Chat'      },
  { id: 'tasks',   icon: <CheckBoxOutlinedIcon    fontSize="small" />,  label: 'Tasks'     },
  { id: 'history', icon: <AccessTimeIcon          fontSize="small" />,  label: 'History'   },
  { id: 'users',   icon: <PeopleOutlineIcon       fontSize="small" />,  label: 'Users'     },
  { id: 'profile', icon: <PersonOutlineIcon       fontSize="small" />,  label: 'Profile'   },
  { id: 'power',   icon: <PowerSettingsNewIcon    fontSize="small" />,  label: 'Power'     },
];

export default function NavBar() {
  const { activeNav, setActiveNav, setSidebarOpen } = useChatContext();

  return (
    <div style={{
      width: 68, background: '#fff', display: 'flex', flexDirection: 'column',
      alignItems: 'center', paddingTop: 16, paddingBottom: 16,
      borderRight: '1px solid #f0f0f0', flexShrink: 0,
    }}>
      {/* Collapse sidebar button */}
      <Tooltip title="Toggle sidebar" placement="right">
        <IconButton
          onClick={() => setSidebarOpen(v => !v)}
          size="small"
          sx={{ mb: 1, color: '#aaa' }}
        >
          <ChevronLeftIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      {/* Main nav pill */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{
          background: 'linear-gradient(180deg, #e03131 0%, #c92a2a 100%)',
          borderRadius: 28, padding: '8px 0',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
          boxShadow: '0 6px 20px rgba(224,49,49,0.35)',
        }}>
          {navItems.map(nav => (
            <Tooltip key={nav.id} title={nav.label} placement="right">
              <IconButton
                onClick={() => setActiveNav(nav.id)}
                size="small"
                sx={{
                  width: 40, height: 40, borderRadius: '12px',
                  background: activeNav === nav.id ? 'rgba(255,255,255,0.25)' : 'transparent',
                  color: activeNav === nav.id ? '#fff' : 'rgba(255,255,255,0.5)',
                  transition: 'all 0.18s',
                  '&:hover': {
                    background: 'rgba(255,255,255,0.18)',
                    color: '#fff',
                  },
                }}
              >
                {nav.icon}
              </IconButton>
            </Tooltip>
          ))}
        </div>
      </div>

      {/* Bottom controls */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, mt: 1 }}>
        <div style={{
          width: 30, height: 30, borderRadius: '50%', background: '#e03131',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 10, fontWeight: 700, cursor: 'pointer',
        }}>EN</div>

        <Tooltip title="Settings" placement="right">
          <IconButton size="small" sx={{ color: '#ccc' }}>
            <SettingsOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </div>
    </div>
  );
}
