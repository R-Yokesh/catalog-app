import { Container, Box, Typography } from '@mui/material'
import data from '../utils/data.json'
import CategorySection from '../components/CategorySection'

const orderedCategories = ['Cars', 'Bikes', 'Phones', 'Computers']

const Home = () => {
  const grouped = data.reduce((acc, item, index) => {
    const itemWithId = { ...item, id: index }
    acc[item.category] = acc[item.category] || []
    acc[item.category].push(itemWithId)
    return acc
  }, {})

  const categories = orderedCategories.concat(Object.keys(grouped).filter((key) => !orderedCategories.includes(key)))

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Box sx={{ mb: 6 }}>
        <Typography
          variant="overline"
          sx={{
            fontWeight: 800,
            letterSpacing: 2,
            color: '#1976d2',
            fontSize: '0.75rem',
            textTransform: 'uppercase',
          }}
        >
          Discover & Explore
        </Typography>
        <Typography
          variant="h2"
          component="h1"
          sx={{
            mt: 2,
            fontWeight: 900,
            lineHeight: 1.1,
            fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
            color: '#1a1a1a',
          }}
        >
          Multi-Category Product Catalog
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mt: 2,
            color: '#666',
            fontSize: '1.05rem',
            maxWidth: '600px',
            lineHeight: 1.6,
          }}
        >
          Browse through our extensive collection of cars, bikes, phones, and computers. Each item is showcased with detailed specifications.
        </Typography>
      </Box>

      {categories.map((category) => (
        <CategorySection key={category} category={category} items={grouped[category]} />
      ))}
    </Container>
  )
}

export default Home
