import PropTypes from 'prop-types'
import { Card, CardActionArea, CardContent, CardMedia, Chip, Stack, Typography, Box } from '@mui/material'
import { Link } from 'react-router-dom'

const ItemCard = ({ item, id }) => {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 12px 24px rgba(0, 0, 0, 0.15)',
        },
      }}
    >
      <CardActionArea
        component={Link}
        to={`/item/${id}`}
        sx={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', height: '100%' }}
      >
        <CardMedia
          component="img"
          height="200"
          image={item.image}
          alt={item.itemname}
          sx={{ objectFit: 'cover', transition: 'transform 0.3s ease', '&:hover': { transform: 'scale(1.05)' } }}
        />
        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', pb: 2 }}>
          <Stack spacing={1.5}>
            <Box>
              <Chip label={item.category} size="small" sx={{ fontWeight: 600, mb: 1 }} />
              <Typography variant="h6" component="h3" sx={{ fontWeight: 700, lineHeight: 1.3, color: '#1a1a1a' }}>
                {item.itemname}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.85rem', lineHeight: 1.4 }}>
              {item.itemprops.slice(0, 2).map((prop) => `${prop.label}`).join(' • ')}
            </Typography>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  )
}

ItemCard.propTypes = {
  item: PropTypes.shape({
    itemname: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    itemprops: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string.isRequired,
        value: PropTypes.string.isRequired,
      }),
    ).isRequired,
    id: PropTypes.number.isRequired,
  }).isRequired,
  id: PropTypes.number.isRequired,
}

export default ItemCard
