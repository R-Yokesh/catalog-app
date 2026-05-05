import { useState } from 'react'
import PropTypes from 'prop-types'
import { Box, Button, Typography } from '@mui/material'
import ItemCard from './ItemCard'

const CategorySection = ({ category, items }) => {
  const [expanded, setExpanded] = useState(false)
  const displayItems = expanded ? items : items.slice(0, 4)
  const hasMore = items.length > 4

  return (
    <Box sx={{ mb: 8 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3, justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <Box>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 700, color: '#1a1a1a' }}>
            {category}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {items.length} {items.length === 1 ? 'item' : 'items'} available
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2.5,
          mb: hasMore ? 3 : 0,
        }}
      >
        {displayItems.map((item) => (
          <Box key={`${category}-${item.id}`} sx={{ flex: '1 1 calc(25% - 20px)', minWidth: '250px', '@media (max-width: 1200px)': { flex: '1 1 calc(33.33% - 20px)', minWidth: '220px' }, '@media (max-width: 768px)': { flex: '1 1 calc(50% - 13px)', minWidth: '180px' }, '@media (max-width: 480px)': { flex: '1 1 100%', minWidth: '100%' } }}>
            <ItemCard item={item} id={item.id} />
          </Box>
        ))}
      </Box>
      {hasMore && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Button
            variant="outlined"
            onClick={() => setExpanded(!expanded)}
            sx={{
              px: 4,
              py: 1.2,
              textTransform: 'capitalize',
              fontSize: '0.95rem',
              fontWeight: 600,
              borderRadius: '8px',
              border: '2px solid #1976d2',
              color: '#1976d2',
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor: '#1976d2',
                color: '#fff',
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
              },
            }}
          >
            {expanded ? `View Less (${items.slice(4).length} hidden)` : `View All (${items.length} total)`}
          </Button>
        </Box>
      )}
    </Box>
  )
}

CategorySection.propTypes = {
  category: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      itemname: PropTypes.string.isRequired,
      category: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
      itemprops: PropTypes.arrayOf(
        PropTypes.shape({
          label: PropTypes.string.isRequired,
          value: PropTypes.string.isRequired,
        }),
      ).isRequired,
    }),
  ).isRequired,
}

export default CategorySection
