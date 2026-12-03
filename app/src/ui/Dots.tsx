import {Box, styled, useTheme} from "@mui/material";
import {Line} from "@/ui/icons/Line";
import {WhiteLine} from "@/ui/icons/WhiteLine";

const DotsAnim = styled(Box)(({theme}) => ({
  position: 'relative',
  left: '-9999px',
  width: '6px',
  height: '6px',
  borderRadius: '5px',
  backgroundColor: theme.palette.secondary.main,
  color: theme.palette.secondary.main,
  boxShadow: '9999px 0 0 -5px',
  animation: 'dot-pulse 1.5s infinite linear',
  animationDelay: '0.25s',
  alignSelf: 'center',
  marginBottom: '5px',

  '&::before, &::after': {
    content: '""',
    display: 'inline-block',
    position: 'absolute',
    top: '0',
    width: '6px',
    height: '6px',
    borderRadius: '5px',
    backgroundColor: theme.palette.secondary.main,
    color: theme.palette.secondary.main,
  },

  '&::before': {
    boxShadow: '9984px 0 0 -5px',
    animation: 'dot-pulse-before 1.5s infinite linear',
    animationDelay: '0s',
  },

  '&::after': {
    boxShadow: '10020px 0 0 -5px',
    animation: 'dot-pulse-after 1.5s infinite linear',
    animationDelay: '0.5s',
  },

  "@keyframes dot-pulse-before": {
    '0%': {
      boxShadow: '9984px 0 0 -5px',
    },
    '30%': {
      boxShadow: '9984px 0 0 2px',
    },
    '60%, 100%': {
      boxShadow: '9984px 0 0 -5px',
    }
  },

  "@keyframes dot-pulse": {
    '0%': {
      boxShadow: '10002px 0 0 -5px',
    },
    '30%': {
      boxShadow: '10002px 0 0 2px',
    },
    '60%, 100%': {
      boxShadow: '10002px 0 0 -5px',
    }
  },

  "@keyframes dot-pulse-after": {
    '0%': {
      boxShadow: '10020px 0 0 -5px',
    },
    '30%': {
      boxShadow: '10020px 0 0 2px',
    },
    '60%, 100%': {
      boxShadow: '10020px 0 0 -5px',
    }
  },
}))

const Dots = () => {
  return (
    <DotsAnim />
  );
};

export default Dots;
