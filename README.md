# ReWaste Skip Selector Challenge

## Project Overview
This project is a redesign of the "Choose Your Skip Size" page for WeWantWaste. It provides a modern, responsive UI for users to select the appropriate skip size for their waste collection needs.

## Features
- **Responsive Design**: Fully responsive layout works seamlessly on mobile, tablet, and desktop devices
- **Real API Integration**: Fetches skip data from the official API
- **Interactive Selection**: Visual feedback when selecting different skip options
- **Detailed Information**: Each skip card displays comprehensive information including:
  - Size in yards and bin bag equivalents
  - Hire period details
  - Placement restrictions (road vs. private property)
  - Heavy waste acceptance
  - Complete pricing with VAT calculation
- **Selection Summary**: Clear summary of the selected skip with key details
- **Loading States**: Elegant loading state while data is being fetched
- **Error Handling**: Graceful error handling with fallback to sample data

## Technical Implementation
- Built with React and Vite for optimal performance
- Styled using Tailwind CSS for consistent, responsive design
- Uses Lucide React for high-quality SVG icons
- Implements modern React patterns including hooks and functional components
- Follows accessibility best practices

## Development Approach
1. **Component Architecture**: Created a modular component structure for maintainability
2. **API Integration**: Implemented fetch with proper error handling and loading states
3. **Responsive Design**: Used Tailwind's responsive utilities to ensure the design works on all screen sizes
4. **Visual Enhancements**: Added subtle animations and transitions for a polished user experience
5. **Fallback Mechanism**: Included sample data as a fallback if the API is unavailable

## Running the Project
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Future Improvements
- Add filter options for specific skip requirements
- Implement address validation and postcode lookup
- Add skip availability calendar
- Improve accessibility features
- Add unit and integration tests
