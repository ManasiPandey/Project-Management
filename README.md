# Nagar Nigam Dashboard

A unified React-based dashboard for managing 17 Nagar Nigam (Municipal Corporations) with integrated GIS capabilities, data visualization, and real-time analytics.

## 🚀 Features

- **Unified Dashboard**: Single application managing all 17 Nagar Nigam
- **GIS Integration**: OpenLayers-based mapping with PostGIS and GeoServer
- **Data Visualization**: Custom charts replacing Looker Studio dependency
- **Real-time Analytics**: Live data updates and interactive dashboards
- **Responsive Design**: Mobile-first approach with Material-UI
- **Open Source**: Completely open-source solution
- **Secure**: Enhanced security compared to previous vanilla JS implementation

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and concurrent features
- **Material-UI (MUI)** - Component library for consistent UI
- **OpenLayers** - Advanced mapping and GIS visualization
- **Chart.js & Recharts** - Data visualization and analytics
- **React Router** - Client-side routing
- **Axios** - HTTP client for API communication

### Backend Integration
- **PostgreSQL** - Primary database
- **PostGIS** - Spatial database extension
- **GeoServer** - Map server for spatial data layers
- **REST APIs** - Backend communication

### Development Tools
- **Create React App** - Build tooling
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting

## 📁 Project Structure

```
nagar-nigam-dashboard/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── dashboard/
│   │   ├── maps/
│   │   └── charts/
│   ├── pages/
│   │   ├── Dashboard.js
│   │   ├── NagarNigamDetail.js
│   │   └── Analytics.js
│   ├── services/
│   │   ├── api.js
│   │   ├── geoserver.js
│   │   └── database.js
│   ├── utils/
│   ├── hooks/
│   └── App.js
├── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- PostgreSQL with PostGIS extension
- GeoServer instance

### Installation

1. **Clone and setup**
   ```bash
   cd "G:\Project React"
   npm install
   ```

2. **Environment Configuration**
   Create `.env` file:
   ```env
   REACT_APP_API_BASE_URL=http://localhost:3001
   REACT_APP_GEOSERVER_URL=http://localhost:8080/geoserver
   REACT_APP_POSTGRES_HOST=localhost
   REACT_APP_POSTGRES_PORT=5432
   ```

3. **Start Development Server**
   ```bash
   npm start
   ```

## 🗺️ GIS Integration

### OpenLayers Configuration
- Vector layers from GeoServer
- PostGIS spatial queries
- Custom map controls and interactions
- Layer switching for different Nagar Nigam

### Supported Data Formats
- GeoJSON
- WMS/WFS layers
- Shapefile import
- KML/KMZ support

## 📊 Analytics & Visualization

### Chart Types
- Bar charts for comparative data
- Line charts for time-series analysis
- Pie charts for categorical data
- Heatmaps for spatial analysis
- Custom dashboards per Nagar Nigam

### Data Sources
- Real-time database queries
- Cached analytics data
- Spatial analysis results
- Historical trend data

## 🏛️ Nagar Nigam Management

The dashboard supports management of all 17 Nagar Nigam with:
- Individual dashboards per corporation
- Comparative analytics across all corporations
- Centralized data management
- Role-based access control

## 🔒 Security Features

- Environment-based configuration
- API authentication
- Secure database connections
- Input validation and sanitization
- CORS configuration

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation in `/docs`
- Review the API documentation

---

**Built with ❤️ for efficient municipal governance**
