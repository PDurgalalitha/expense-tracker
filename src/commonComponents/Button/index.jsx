import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

export function CommonButton({
  children,
  variant = 'contained',
  color = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  fullWidth = false,
  type = 'button',
  onClick,
}) {
  return (
    <Button 
      type={type}
      variant={variant}
      color={color}
      size={size}
      fullWidth={fullWidth}
      disabled={disabled || loading}
      onClick={onClick}
      sx={{
        textTransform: 'none',
        borderRadius: 2,
        fontWeight: 600,
        backgroundColor: '#B2BD7E'
      }}
    >
      {loading ? (
        
        <CircularProgress size={20} color="inherit" />
      ) : (
        children
      )}
    </Button>
  );
}
