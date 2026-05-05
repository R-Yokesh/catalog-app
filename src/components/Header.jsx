import { AppBar, Box, Container, IconButton, Toolbar, Typography } from '@mui/material'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'
import { Link, useLocation } from 'react-router-dom'

const Header = () => {
  const location = useLocation()
//   const showBack = location.pathname.startsWith('/item/')

  return (
  <AppBar
  position="sticky"
  elevation={3}
  sx={{
    mb: 3,
    backgroundColor: "#ffffff",
    color: "#000", 
  }}
>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', minHeight: 72 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {/* {showBack && (
              <IconButton component={Link} to="/" color="inherit" aria-label="Back to home">
                <ArrowBackIosNewIcon fontSize="small" />
              </IconButton>
            )} */}
<Typography
  variant="h6"
  component={Link}
  to="/"
  sx={{
    textDecoration: "none",
    fontFamily: "'Poppins', sans-serif",
    fontWeight: "bold",
    fontSize: "1.5rem",
    letterSpacing: "0.5px",
    color: "#000",
    transition: "0.3s ease",
  }}
>
  Dynamic Catalog
</Typography>
          </Box>
          {/* <Typography variant="body2" color="inherit" sx={{ display: { xs: 'none', sm: 'block' } }}>
            Browse cars, bikes, phones, and computers
          </Typography> */}
        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Header
