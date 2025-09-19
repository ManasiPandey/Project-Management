# Setup Guide - Nagar Nigam Dashboard

This guide explains how to set up the complete system including GeoServer, PostgreSQL/PostGIS, and the React dashboard.

## Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React App     │    │   Node.js API   │    │   PostgreSQL    │
│   (Frontend)    │◄──►│   (Backend)     │◄──►│   + PostGIS     │
│   Port: 3000    │    │   Port: 3001    │    │   Port: 5432    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                                              │
         │              ┌─────────────────┐             │
         └─────────────►│   GeoServer     │◄────────────┘
                        │   Port: 8080    │
                        └─────────────────┘
```

## Prerequisites

1. **Node.js** (v16 or higher)
2. **PostgreSQL** (v12 or higher)
3. **PostGIS Extension**
4. **Java** (v11 or higher for GeoServer)
5. **GeoServer** (v2.23 or higher)

## Step 1: Database Setup

### Install PostgreSQL with PostGIS

#### Windows:
```bash
# Download PostgreSQL from https://www.postgresql.org/download/windows/
# During installation, make sure to include PostGIS extension

# Or use chocolatey:
choco install postgresql postgis
```

#### Ubuntu/Debian:
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib postgis postgresql-14-postgis-3
```

### Create Database and Enable PostGIS

```sql
-- Connect to PostgreSQL as superuser
psql -U postgres

-- Create database
CREATE DATABASE nagar_nigam_db;

-- Connect to the new database
\c nagar_nigam_db;

-- Enable PostGIS extension
CREATE EXTENSION postgis;
CREATE EXTENSION postgis_topology;

-- Verify installation
SELECT PostGIS_Version();
```

### Create Sample Tables

```sql
-- Create Nagar Nigam table
CREATE TABLE nagar_nigam (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(10) UNIQUE NOT NULL,
    population INTEGER,
    area_sqkm DECIMAL(10,2),
    budget BIGINT,
    geom GEOMETRY(MULTIPOLYGON, 4326),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Ward boundaries table
CREATE TABLE ward_boundaries (
    id SERIAL PRIMARY KEY,
    ward_number INTEGER,
    ward_name VARCHAR(100),
    nagar_nigam_id INTEGER REFERENCES nagar_nigam(id),
    population INTEGER,
    area_sqkm DECIMAL(8,2),
    geom GEOMETRY(POLYGON, 4326)
);

-- Create infrastructure tables
CREATE TABLE roads (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200),
    road_type VARCHAR(50),
    nagar_nigam_id INTEGER REFERENCES nagar_nigam(id),
    length_km DECIMAL(8,2),
    condition VARCHAR(20),
    geom GEOMETRY(LINESTRING, 4326)
);

-- Create spatial indexes
CREATE INDEX idx_nagar_nigam_geom ON nagar_nigam USING GIST(geom);
CREATE INDEX idx_ward_boundaries_geom ON ward_boundaries USING GIST(geom);
CREATE INDEX idx_roads_geom ON roads USING GIST(geom);
```

## Step 2: GeoServer Installation

### Download and Install GeoServer

#### Windows:
1. Download GeoServer from: https://geoserver.org/download/
2. Extract to `C:\Program Files\GeoServer`
3. Run `bin\startup.bat`

#### Linux:
```bash
# Download GeoServer
wget https://sourceforge.net/projects/geoserver/files/GeoServer/2.23.2/geoserver-2.23.2-bin.zip

# Extract
unzip geoserver-2.23.2-bin.zip
sudo mv geoserver-2.23.2 /opt/geoserver

# Set JAVA_HOME
export JAVA_HOME=/usr/lib/jvm/java-11-openjdk-amd64

# Start GeoServer
cd /opt/geoserver/bin
sudo ./startup.sh
```

### Configure GeoServer

1. **Access GeoServer Admin**: http://localhost:8080/geoserver
   - Username: `admin`
   - Password: `geoserver`

2. **Create Workspace**:
   - Go to Workspaces → Add new workspace
   - Name: `nagar_nigam`
   - Namespace URI: `http://localhost:8080/nagar_nigam`

3. **Add PostgreSQL Data Store**:
   - Go to Stores → Add new Store → PostGIS
   - Workspace: `nagar_nigam`
   - Data Source Name: `nagar_nigam_db`
   - Host: `localhost`
   - Port: `5432`
   - Database: `nagar_nigam_db`
   - Username: `postgres`
   - Password: `your_password`

4. **Publish Layers**:
   - Go to Layers → Add a new layer
   - Select your data store
   - Publish tables: `nagar_nigam`, `ward_boundaries`, `roads`

## Step 3: Backend API Setup

### Install Dependencies

```bash
cd backend
npm install
```

### Configure Environment

```bash
# Copy environment template
cp .env.example .env

# Edit .env file with your database credentials
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nagar_nigam_db
DB_USER=postgres
DB_PASSWORD=your_password
```

### Start Backend Server

```bash
# Development mode
npm run dev

# Production mode
npm start
```

The API will be available at: http://localhost:3001

## Step 4: Frontend Setup

### Install Dependencies

```bash
# In the main project directory
npm install
```

### Configure Environment

```bash
# Copy environment template
cp .env.example .env

# Edit .env file
REACT_APP_API_BASE_URL=http://localhost:3001
REACT_APP_GEOSERVER_URL=http://localhost:8080/geoserver
```

### Start React Application

```bash
npm start
```

The dashboard will be available at: http://localhost:3000

## Step 5: Data Import (Optional)

### Import Spatial Data

You can import your existing spatial data using various methods:

#### Using QGIS:
1. Install QGIS
2. Connect to your PostgreSQL database
3. Import shapefiles/GeoJSON directly to PostGIS tables

#### Using ogr2ogr:
```bash
# Import shapefile to PostGIS
ogr2ogr -f "PostgreSQL" PG:"host=localhost user=postgres dbname=nagar_nigam_db password=your_password" your_shapefile.shp -nln table_name

# Import GeoJSON
ogr2ogr -f "PostgreSQL" PG:"host=localhost user=postgres dbname=nagar_nigam_db password=your_password" your_data.geojson -nln table_name
```

## Troubleshooting

### Common Issues

1. **GeoServer not starting**:
   - Check Java version: `java -version`
   - Ensure JAVA_HOME is set correctly
   - Check port 8080 is not in use

2. **Database connection failed**:
   - Verify PostgreSQL is running: `sudo systemctl status postgresql`
   - Check firewall settings
   - Verify credentials in .env file

3. **PostGIS extension error**:
   ```sql
   -- If PostGIS installation fails
   CREATE EXTENSION IF NOT EXISTS postgis;
   ```

4. **CORS errors in browser**:
   - Ensure backend CORS_ORIGIN matches frontend URL
   - Check if both servers are running

### Performance Optimization

1. **Database Indexes**:
   ```sql
   -- Add indexes for better performance
   CREATE INDEX idx_nagar_nigam_id ON ward_boundaries(nagar_nigam_id);
   CREATE INDEX idx_roads_nagar_nigam ON roads(nagar_nigam_id);
   ```

2. **GeoServer Caching**:
   - Enable GeoWebCache in GeoServer admin
   - Configure tile caching for better map performance

## Security Considerations

1. **Change default passwords**:
   - GeoServer admin password
   - PostgreSQL passwords

2. **Configure firewall**:
   ```bash
   # Allow only necessary ports
   sudo ufw allow 3000  # React app
   sudo ufw allow 3001  # API server
   sudo ufw deny 5432   # PostgreSQL (internal only)
   sudo ufw deny 8080   # GeoServer (internal only)
   ```

3. **Use environment variables**:
   - Never commit passwords to version control
   - Use strong JWT secrets

## Next Steps

1. Import your actual spatial data
2. Configure GeoServer styles for better visualization
3. Set up SSL certificates for production
4. Configure backup strategies for PostgreSQL
5. Set up monitoring and logging

For additional help, refer to:
- [GeoServer Documentation](https://docs.geoserver.org/)
- [PostGIS Documentation](https://postgis.net/documentation/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
