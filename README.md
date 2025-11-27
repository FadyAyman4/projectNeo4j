# 🎬 Neo4j Movie Character Graph Manager

A modern, full-stack Next.js 14 application with complete CRUD operations for managing a movie character graph database using Neo4j. Features a beautiful UI built with TailwindCSS and interactive D3.js graph visualization.

## 📌 Project Overview

This application demonstrates a complete graph database implementation featuring **The Matrix** character universe. It provides full CRUD operations on both nodes (characters) and relationships (interactions) with an intuitive interface and powerful search capabilities.

## ✨ Features

### Complete CRUD Operations
- ✅ **Create** nodes with properties
- ✅ **Create** relationships with properties
- ✅ **Update** node properties
- ✅ **Update** relationship properties
- ✅ **Delete** nodes
- ✅ **Delete** relationships
- ✅ **Delete** specific properties from nodes/relationships

### Advanced Search
- 🔍 Search nodes by name, role, or age
- 🔍 Search relationships by type
- 🔍 Real-time filtering with server actions

### Interactive Visualization
- 📊 D3.js force-directed graph visualization
- 🎯 Click nodes and relationships to view details
- 🖱️ Drag nodes to reposition
- 🔍 Zoom and pan support

### Modern UI
- 🎨 Beautiful TailwindCSS design with gradient themes
- 🌈 Soft blue and purple color palette
- 📱 Responsive layout
- ⚡ Fast server-side rendering

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Database:** Neo4j (Aura or Local)
- **Styling:** TailwindCSS
- **Visualization:** D3.js
- **Data Fetching:** Server Actions

## 📁 Project Structure

```
projectNeo4j/
├── app/
│   ├── layout.tsx              # Root layout with navigation
│   ├── page.tsx                # Home dashboard
│   ├── globals.css             # Global styles
│   ├── nodes/
│   │   └── page.tsx            # Character management page
│   ├── relationships/
│   │   └── page.tsx            # Relationship management page
│   └── visualize/
│       └── page.tsx            # Graph visualization page
├── components/
│   ├── NodeForm.tsx            # Create character form
│   ├── NodeList.tsx            # Character list with edit/delete
│   ├── RelationshipForm.tsx    # Create relationship form
│   ├── RelationshipList.tsx    # Relationship list with edit/delete
│   └── GraphViewer.tsx         # D3.js graph visualization
├── lib/
│   ├── neo4j.ts                # Neo4j driver configuration
│   └── actions.ts              # Server actions for all CRUD operations
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
└── .env.local.example          # Environment variables template
```

## 🚀 Getting Started

### Prerequisites

1. **Node.js** (v18 or higher)
2. **Neo4j Database** - Choose one:
   - **Neo4j Aura** (Free cloud instance): https://neo4j.com/cloud/aura/
   - **Neo4j Desktop** (Local): https://neo4j.com/download/

### Installation Steps

#### 1. Clone or Navigate to the Project

```powershell
cd f:\collage\projectNeo4j
```

#### 2. Install Dependencies

```powershell
npm install
```

#### 3. Set Up Neo4j

**Option A: Neo4j Aura (Recommended for beginners)**

1. Go to https://neo4j.com/cloud/aura/
2. Create a free account
3. Create a new database instance
4. Save the connection URI, username, and password

**Option B: Neo4j Desktop (Local)**

1. Download Neo4j Desktop from https://neo4j.com/download/
2. Install and create a new project
3. Create a new database
4. Start the database
5. Note the bolt URI (usually `bolt://localhost:7687`)
6. Set a password

#### 4. Configure Environment Variables

Create a `.env.local` file in the project root:

```powershell
Copy-Item .env.local.example .env.local
```

Edit `.env.local` and add your Neo4j credentials:

```env
# For Neo4j Aura:
NEO4J_URI=neo4j+s://xxxxx.databases.neo4j.io
NEO4J_USER=neo4j
NEO4J_PASSWORD=your-password-here

# OR for Local Neo4j:
# NEO4J_URI=bolt://localhost:7687
# NEO4J_USER=neo4j
# NEO4J_PASSWORD=your-local-password
```

#### 5. Run the Development Server

```powershell
npm run dev
```

#### 6. Open the Application

Open your browser and navigate to:
```
http://localhost:3000
```

The application will automatically initialize with sample Matrix character data on first load!

## 📊 Sample Dataset

The application includes a pre-populated dataset featuring The Matrix characters:

### Characters (Nodes)
- **Neo** - The One, 35 years old, 3 movie appearances
- **Morpheus** - Captain, 45 years old, 3 movie appearances
- **Trinity** - Hacker, 32 years old, 3 movie appearances
- **Agent Smith** - Program, 3 movie appearances
- **Oracle** - Program, 3 movie appearances
- **Architect** - Program, 1 movie appearance
- **Cypher** - Traitor, 38 years old, 1 movie appearance
- **Tank** - Operator, 30 years old, 1 movie appearance

### Relationships
- Morpheus **MENTORS** Neo (strength: 10)
- Trinity **LOVES** Neo (strength: 10)
- Neo **FIGHTS** Agent Smith (encounters: 5, intensity: 10)
- Oracle **GUIDES** Neo (meetings: 3, cryptic: true)
- Architect **CREATED** Agent Smith
- Cypher **BETRAYS** Morpheus (severity: 9)
- Tank **SUPPORTS** Neo (loyalty: 10)
- And more...

## 🎯 Usage Guide

### Managing Characters (Nodes)

1. Navigate to **Characters** page
2. Fill out the form to create a new character
3. View all characters in the list
4. Click **Edit** to update character properties
5. Click **Delete** to remove a character
6. Use the search form to find specific characters

### Managing Relationships

1. Navigate to **Relationships** page
2. Select from/to characters and relationship type
3. Add properties as JSON (e.g., `{"strength": 10}`)
4. View all relationships in the list
5. Click **Edit** to update relationship properties
6. Click **Delete** to remove a relationship
7. Delete individual properties using the ✕ button

### Visualizing the Graph

1. Navigate to **Visualize** page
2. View the interactive force-directed graph
3. Click nodes to see character details
4. Click relationships to see connection details
5. Drag nodes to reposition them
6. Scroll to zoom in/out
7. Click background to deselect

## 🔧 Available Scripts

```powershell
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm start            # Start production server

# Linting
npm run lint         # Run ESLint
```

## 📝 Cypher Query Examples

The application uses Cypher queries for all operations. Here are some examples:

### Create a Character
```cypher
CREATE (c:Character {name: 'Neo', role: 'The One', age: 35, movieAppearances: 3})
RETURN c
```

### Create a Relationship
```cypher
MATCH (start:Character {name: 'Morpheus'})
MATCH (end:Character {name: 'Neo'})
CREATE (start)-[r:MENTORS {strength: 10}]->(end)
RETURN r
```

### Search Characters by Name
```cypher
MATCH (c:Character)
WHERE c.name CONTAINS 'Neo'
RETURN c
```

### Get All Relationships
```cypher
MATCH (start:Character)-[r]->(end:Character)
RETURN start.name, type(r), end.name, properties(r)
```

## 🎨 UI Components

### Color Scheme
- **Primary (Blue):** `#0ea5e9` - Used for nodes and primary actions
- **Accent (Purple):** `#a855f7` - Used for relationships and secondary actions
- **Success (Green):** `#22c55e` - Used for success messages
- **Error (Red):** `#ef4444` - Used for error messages

### Design Principles
- ✅ Clean, card-based layout
- ✅ Consistent spacing and padding
- ✅ Soft gradients for visual depth
- ✅ Professional button styles
- ✅ Responsive grid layouts

## 🐛 Troubleshooting

### Connection Issues

If you can't connect to Neo4j:

1. Verify your `.env.local` credentials are correct
2. For Aura: Ensure you're using `neo4j+s://` protocol
3. For Local: Ensure Neo4j is running and using `bolt://`
4. Check firewall settings

### Build Issues

If `npm install` fails:

```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules
npm install
```

### Port Already in Use

If port 3000 is already in use:

```powershell
# Use a different port
$env:PORT=3001; npm run dev
```

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Neo4j Documentation](https://neo4j.com/docs/)
- [Neo4j JavaScript Driver](https://neo4j.com/docs/javascript-manual/current/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [D3.js Documentation](https://d3js.org/)

## 🎓 Key Concepts

### Next.js App Router
- Server Components for data fetching
- Server Actions for mutations
- File-based routing

### Neo4j Graph Database
- Nodes represent entities (characters)
- Relationships connect nodes with direction
- Properties store data on both nodes and relationships
- Cypher query language for graph operations

### Server Actions
All database operations are performed via Next.js server actions, providing:
- Type-safe API calls
- Automatic revalidation
- No separate API routes needed

## 🤝 Contributing

Feel free to extend this project with:
- Additional relationship types
- More complex Cypher queries
- Enhanced visualization options
- Different datasets
- Export/import functionality

## 📄 License

This project is created for educational purposes.

## 🎉 Acknowledgments

- Neo4j team for the excellent graph database
- Vercel team for Next.js
- The Matrix franchise for the character data
- D3.js community for visualization tools

---

**Built with ❤️ using Next.js 14, Neo4j, and TailwindCSS**

For questions or issues, please refer to the documentation links above or check the Neo4j community forums.
