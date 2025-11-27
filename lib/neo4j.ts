import neo4j, { Driver, Session } from "neo4j-driver";

let driver: Driver | null = null;

export function getDriver(): Driver {
  if (!driver) {
    const uri = process.env.NEO4J_URI;
    const user = process.env.NEO4J_USER;
    const password = process.env.NEO4J_PASSWORD;

    if (!uri || !user || !password) {
      throw new Error("Neo4j connection details not configured. Please check your .env.local file.");
    }

    driver = neo4j.driver(uri, neo4j.auth.basic(user, password));
  }
  return driver;
}

export async function getSession(): Promise<Session> {
  const driver = getDriver();
  return driver.session();
}

export async function closeDriver(): Promise<void> {
  if (driver) {
    await driver.close();
    driver = null;
  }
}

// Initialize sample data
export async function initializeSampleData() {
  const session = await getSession();
  
  try {
    // Check if data already exists
    const checkResult = await session.run("MATCH (n) RETURN count(n) as count");
    const count = checkResult.records[0].get("count").toNumber();
    
    if (count > 0) {
      return { success: true, message: "Data already exists" };
    }

    // Create Movie Character nodes
    await session.run(`
      CREATE (neo:Character {name: 'Neo', role: 'The One', age: 35, movieAppearances: 3})
      CREATE (morpheus:Character {name: 'Morpheus', role: 'Captain', age: 45, movieAppearances: 3})
      CREATE (trinity:Character {name: 'Trinity', role: 'Hacker', age: 32, movieAppearances: 3})
      CREATE (smith:Character {name: 'Agent Smith', role: 'Program', age: 0, movieAppearances: 3})
      CREATE (oracle:Character {name: 'Oracle', role: 'Program', age: 0, movieAppearances: 3})
      CREATE (architect:Character {name: 'Architect', role: 'Program', age: 0, movieAppearances: 1})
      CREATE (cypher:Character {name: 'Cypher', role: 'Traitor', age: 38, movieAppearances: 1})
      CREATE (tank:Character {name: 'Tank', role: 'Operator', age: 30, movieAppearances: 1})
    `);

    // Create relationships
    await session.run(`
      MATCH (neo:Character {name: 'Neo'})
      MATCH (morpheus:Character {name: 'Morpheus'})
      MATCH (trinity:Character {name: 'Trinity'})
      MATCH (smith:Character {name: 'Agent Smith'})
      MATCH (oracle:Character {name: 'Oracle'})
      MATCH (architect:Character {name: 'Architect'})
      MATCH (cypher:Character {name: 'Cypher'})
      MATCH (tank:Character {name: 'Tank'})
      
      CREATE (morpheus)-[:MENTORS {since: 'Beginning', strength: 10}]->(neo)
      CREATE (trinity)-[:LOVES {since: 'Matrix 1', strength: 10}]->(neo)
      CREATE (neo)-[:FIGHTS {encounters: 5, intensity: 10}]->(smith)
      CREATE (oracle)-[:GUIDES {meetings: 3, cryptic: true}]->(neo)
      CREATE (architect)-[:CREATED {purpose: 'Control'}]->(smith)
      CREATE (cypher)-[:BETRAYS {reason: 'Comfort', severity: 9}]->(morpheus)
      CREATE (tank)-[:SUPPORTS {role: 'Operator', loyalty: 10}]->(neo)
      CREATE (morpheus)-[:TRUSTS {level: 10}]->(trinity)
      CREATE (trinity)-[:TRUSTS {level: 10}]->(morpheus)
      CREATE (neo)-[:CONSULTS {frequency: 3}]->(oracle)
    `);

    return { success: true, message: "Sample data initialized successfully" };
  } catch (error) {
    console.error("Error initializing sample data:", error);
    return { success: false, message: "Failed to initialize sample data" };
  } finally {
    await session.close();
  }
}

// Type definitions
export interface Node {
  identity: string;
  labels: string[];
  properties: Record<string, any>;
}

export interface Relationship {
  identity: string;
  type: string;
  start: string;
  end: string;
  properties: Record<string, any>;
  startNode?: string;
  endNode?: string;
}
