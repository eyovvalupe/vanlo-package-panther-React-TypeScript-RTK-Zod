import { Box } from '@mui/material';
import OnlineIcon from 'assets/icons/OnlineIcon.svg';
import './Avatar.scss';
interface Props {
  isOnline: boolean;
  username: string;
};

const Avatar = (props: Props) => {
    return (
        <Box className="user-avatar">
          {props.username.slice(0, 1).toUpperCase()}
          <Box className="online-icon">
            <img src={OnlineIcon} alt="" />
          </Box>
        </Box>
    )
}

export default Avatar;