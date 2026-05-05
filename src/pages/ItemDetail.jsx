import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Box,
  Button,
  Card,
  Chip,
  Container,
  Stack,
  Typography,
} from '@mui/material'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'
import data from '../utils/data.json'

const ItemDetail = () => {
  const { itemId } = useParams()
  const navigate = useNavigate()
  const item = useMemo(() => data[Number(itemId)], [itemId])

  if (!item) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Item not found
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          The item you are looking for does not exist or the link is invalid.
        </Typography>
        <Button variant="contained" onClick={() => navigate('/')}>Return Home</Button>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Button
          variant="text"
          startIcon={<ArrowBackIosNewIcon />}
          onClick={() => navigate('/')}
          sx={{ alignSelf: 'flex-start', color: '#1976d2', fontWeight: 600 }}
        >
          Back to catalog
        </Button>

        <Box
          sx={{
            display: 'flex',
            gap: 4,
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'center', md: 'flex-start' },
          }}
        >
          <Box
            sx={{
              flex: '1 1 45%',
              minWidth: { xs: '100%', md: '0' },
              maxWidth: { xs: '100%', md: '550px' },
            }}
          >
            <Card
              elevation={0}
              sx={{
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
              }}
            >
              <Box
                component="img"
                src={item.image}
                alt={item.itemname}
                sx={{
                  width: '100%',
                  height: { xs: '300px', md: '450px' },
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </Card>
          </Box>

          <Box
            sx={{
              flex: '1 1 55%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <Stack spacing={3}>
              <Box>
                <Chip
                  label={item.category}
                  sx={{
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    mb: 2,
                    height: '32px',
                  }}
                />
                <Typography
                  variant="h3"
                  component="h1"
                  sx={{
                    fontWeight: 800,
                    lineHeight: 1.2,
                    color: '#1a1a1a',
                    mt: 1,
                  }}
                >
                  {item.itemname}
                </Typography>
              </Box>

              <Box>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 700,
                    color: '#666',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    mb: 2,
                  }}
                >
                  Key Specifications
                </Typography>
                <Stack spacing={1.5}>
                  {item.itemprops.map((prop, idx) => (
                    <Box
                      key={prop.label}
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        pb: 1.5,
                        borderBottom: idx !== item.itemprops.length - 1 ? '1px solid #e0e0e0' : 'none',
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 600,
                          color: '#333',
                        }}
                      >
                        {prop.label}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#1976d2',
                          fontWeight: 700,
                          fontSize: '0.95rem',
                        }}
                      >
                        {prop.value}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>

              {/* <Box sx={{ pt: 2 }}>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    py: 1.5,
                    fontSize: '1rem',
                    fontWeight: 700,
                    borderRadius: '8px',
                    textTransform: 'capitalize',
                    background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
                    boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 20px rgba(25, 118, 210, 0.4)',
                    },
                  }}
                >
                  View More Details
                </Button>
              </Box> */}
            </Stack>
          </Box>
        </Box>
      </Stack>
    </Container>
  )
}

export default ItemDetail
