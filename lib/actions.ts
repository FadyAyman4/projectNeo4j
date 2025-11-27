"use server";

import { getSession } from "@/lib/neo4j";
import { revalidatePath } from "next/cache";

// ==================== NODE ACTIONS ====================

export async function createNode(formData: FormData) {
  const session = await getSession();
  
  try {
    const name = formData.get("name") as string;
    const role = formData.get("role") as string;
    const age = parseInt(formData.get("age") as string);
    const movieAppearances = parseInt(formData.get("movieAppearances") as string);

    await session.run(
      `CREATE (c:Character {name: $name, role: $role, age: $age, movieAppearances: $movieAppearances})
       RETURN c`,
      { name, role, age, movieAppearances }
    );

    revalidatePath("/nodes");
    return { success: true, message: "Character created successfully" };
  } catch (error: any) {
    return { success: false, message: error.message };
  } finally {
    await session.close();
  }
}

export async function updateNode(formData: FormData) {
  const session = await getSession();
  
  try {
    const oldName = formData.get("oldName") as string;
    const name = formData.get("name") as string;
    const role = formData.get("role") as string;
    const age = parseInt(formData.get("age") as string);
    const movieAppearances = parseInt(formData.get("movieAppearances") as string);

    await session.run(
      `MATCH (c:Character {name: $oldName})
       SET c.name = $name, c.role = $role, c.age = $age, c.movieAppearances = $movieAppearances
       RETURN c`,
      { oldName, name, role, age, movieAppearances }
    );

    revalidatePath("/nodes");
    return { success: true, message: "Character updated successfully" };
  } catch (error: any) {
    return { success: false, message: error.message };
  } finally {
    await session.close();
  }
}

export async function deleteNode(name: string) {
  const session = await getSession();
  
  try {
    await session.run(
      `MATCH (c:Character {name: $name})
       DETACH DELETE c`,
      { name }
    );

    revalidatePath("/nodes");
    return { success: true, message: "Character deleted successfully" };
  } catch (error: any) {
    return { success: false, message: error.message };
  } finally {
    await session.close();
  }
}

export async function deleteNodeProperty(name: string, property: string) {
  const session = await getSession();
  
  try {
    await session.run(
      `MATCH (c:Character {name: $name})
       REMOVE c.${property}
       RETURN c`,
      { name }
    );

    revalidatePath("/nodes");
    return { success: true, message: `Property '${property}' deleted successfully` };
  } catch (error: any) {
    return { success: false, message: error.message };
  } finally {
    await session.close();
  }
}

export async function searchNodes(searchTerm: string, searchField: string) {
  const session = await getSession();
  
  try {
    let query = "";
    let params: any = {};

    if (searchField === "name") {
      query = `MATCH (c:Character) WHERE c.name CONTAINS $searchTerm RETURN c`;
      params = { searchTerm };
    } else if (searchField === "role") {
      query = `MATCH (c:Character) WHERE c.role CONTAINS $searchTerm RETURN c`;
      params = { searchTerm };
    } else if (searchField === "age") {
      query = `MATCH (c:Character) WHERE c.age >= $age RETURN c`;
      params = { age: parseInt(searchTerm) };
    } else {
      query = `MATCH (c:Character) RETURN c`;
    }

    const result = await session.run(query, params);
    const nodes = result.records.map(record => {
      const node = record.get("c");
      // Convert Neo4j Integer objects to plain numbers
      const properties: Record<string, any> = {};
      Object.keys(node.properties).forEach(key => {
        const value = node.properties[key];
        if (value && typeof value === 'object' && 'toNumber' in value) {
          properties[key] = value.toNumber();
        } else {
          properties[key] = value;
        }
      });
      
      return {
        identity: node.identity.toString(),
        labels: node.labels,
        properties
      };
    });

    return { success: true, data: nodes };
  } catch (error: any) {
    return { success: false, message: error.message, data: [] };
  } finally {
    await session.close();
  }
}

export async function getAllNodes() {
  const session = await getSession();
  
  try {
    const result = await session.run(`MATCH (c:Character) RETURN c ORDER BY c.name`);
    const nodes = result.records.map(record => {
      const node = record.get("c");
      // Convert Neo4j Integer objects to plain numbers
      const properties: Record<string, any> = {};
      Object.keys(node.properties).forEach(key => {
        const value = node.properties[key];
        if (value && typeof value === 'object' && 'toNumber' in value) {
          properties[key] = value.toNumber();
        } else {
          properties[key] = value;
        }
      });
      
      return {
        identity: node.identity.toString(),
        labels: node.labels,
        properties
      };
    });

    return { success: true, data: nodes };
  } catch (error: any) {
    return { success: false, message: error.message, data: [] };
  } finally {
    await session.close();
  }
}

// ==================== RELATIONSHIP ACTIONS ====================

export async function createRelationship(formData: FormData) {
  const session = await getSession();
  
  try {
    const startNode = formData.get("startNode") as string;
    const endNode = formData.get("endNode") as string;
    const type = formData.get("type") as string;
    const properties = formData.get("properties") as string;

    let propsObj: any = {};
    if (properties) {
      try {
        propsObj = JSON.parse(properties);
      } catch {
        return { success: false, message: "Invalid JSON for properties" };
      }
    }

    const propString = Object.keys(propsObj)
      .map(key => `${key}: $${key}`)
      .join(", ");

    const query = `
      MATCH (start:Character {name: $startNode})
      MATCH (end:Character {name: $endNode})
      CREATE (start)-[r:${type} {${propString}}]->(end)
      RETURN r
    `;

    await session.run(query, { startNode, endNode, ...propsObj });

    revalidatePath("/relationships");
    return { success: true, message: "Relationship created successfully" };
  } catch (error: any) {
    return { success: false, message: error.message };
  } finally {
    await session.close();
  }
}

export async function updateRelationship(formData: FormData) {
  const session = await getSession();
  
  try {
    const startNode = formData.get("startNode") as string;
    const endNode = formData.get("endNode") as string;
    const type = formData.get("type") as string;
    const properties = formData.get("properties") as string;

    let propsObj: any = {};
    if (properties) {
      try {
        propsObj = JSON.parse(properties);
      } catch {
        return { success: false, message: "Invalid JSON for properties" };
      }
    }

    const setString = Object.keys(propsObj)
      .map(key => `r.${key} = $${key}`)
      .join(", ");

    const query = `
      MATCH (start:Character {name: $startNode})-[r:${type}]->(end:Character {name: $endNode})
      SET ${setString}
      RETURN r
    `;

    await session.run(query, { startNode, endNode, ...propsObj });

    revalidatePath("/relationships");
    return { success: true, message: "Relationship updated successfully" };
  } catch (error: any) {
    return { success: false, message: error.message };
  } finally {
    await session.close();
  }
}

export async function deleteRelationship(startNode: string, endNode: string, type: string) {
  const session = await getSession();
  
  try {
    await session.run(
      `MATCH (start:Character {name: $startNode})-[r:${type}]->(end:Character {name: $endNode})
       DELETE r`,
      { startNode, endNode }
    );

    revalidatePath("/relationships");
    return { success: true, message: "Relationship deleted successfully" };
  } catch (error: any) {
    return { success: false, message: error.message };
  } finally {
    await session.close();
  }
}

export async function deleteRelationshipProperty(
  startNode: string,
  endNode: string,
  type: string,
  property: string
) {
  const session = await getSession();
  
  try {
    await session.run(
      `MATCH (start:Character {name: $startNode})-[r:${type}]->(end:Character {name: $endNode})
       REMOVE r.${property}
       RETURN r`,
      { startNode, endNode }
    );

    revalidatePath("/relationships");
    return { success: true, message: `Property '${property}' deleted successfully` };
  } catch (error: any) {
    return { success: false, message: error.message };
  } finally {
    await session.close();
  }
}

export async function searchRelationships(searchTerm: string, searchField: string) {
  const session = await getSession();
  
  try {
    let query = "";
    let params: any = {};

    if (searchField === "type") {
      query = `
        MATCH (start:Character)-[r]->(end:Character)
        WHERE type(r) CONTAINS $searchTerm
        RETURN start.name as startNode, end.name as endNode, type(r) as type, properties(r) as properties, id(r) as id
      `;
      params = { searchTerm };
    } else {
      query = `
        MATCH (start:Character)-[r]->(end:Character)
        RETURN start.name as startNode, end.name as endNode, type(r) as type, properties(r) as properties, id(r) as id
      `;
    }

    const result = await session.run(query, params);
    const relationships = result.records.map(record => {
      const props = record.get("properties");
      // Convert Neo4j Integer objects to plain numbers
      const properties: Record<string, any> = {};
      Object.keys(props).forEach(key => {
        const value = props[key];
        if (value && typeof value === 'object' && 'toNumber' in value) {
          properties[key] = value.toNumber();
        } else if (typeof value === 'boolean') {
          properties[key] = value;
        } else {
          properties[key] = value;
        }
      });
      
      return {
        identity: record.get("id").toString(),
        startNode: record.get("startNode"),
        endNode: record.get("endNode"),
        type: record.get("type"),
        properties
      };
    });

    return { success: true, data: relationships };
  } catch (error: any) {
    return { success: false, message: error.message, data: [] };
  } finally {
    await session.close();
  }
}

export async function getAllRelationships() {
  const session = await getSession();
  
  try {
    const result = await session.run(`
      MATCH (start:Character)-[r]->(end:Character)
      RETURN start.name as startNode, end.name as endNode, type(r) as type, properties(r) as properties, id(r) as id
      ORDER BY startNode, endNode
    `);

    const relationships = result.records.map(record => {
      const props = record.get("properties");
      // Convert Neo4j Integer objects to plain numbers
      const properties: Record<string, any> = {};
      Object.keys(props).forEach(key => {
        const value = props[key];
        if (value && typeof value === 'object' && 'toNumber' in value) {
          properties[key] = value.toNumber();
        } else if (typeof value === 'boolean') {
          properties[key] = value;
        } else {
          properties[key] = value;
        }
      });
      
      return {
        identity: record.get("id").toString(),
        startNode: record.get("startNode"),
        endNode: record.get("endNode"),
        type: record.get("type"),
        properties
      };
    });

    return { success: true, data: relationships };
  } catch (error: any) {
    return { success: false, message: error.message, data: [] };
  } finally {
    await session.close();
  }
}

// ==================== GRAPH VISUALIZATION DATA ====================

export async function getGraphData() {
  const session = await getSession();
  
  try {
    const result = await session.run(`
      MATCH (c:Character)
      OPTIONAL MATCH (c)-[r]->(other:Character)
      RETURN c, collect({rel: r, node: other}) as relationships
    `);

    const nodes: any[] = [];
    const links: any[] = [];
    const nodeMap = new Map();

    result.records.forEach(record => {
      const node = record.get("c");
      
      // Convert Neo4j Integer objects to plain numbers
      const properties: Record<string, any> = {};
      Object.keys(node.properties).forEach(key => {
        const value = node.properties[key];
        if (value && typeof value === 'object' && 'toNumber' in value) {
          properties[key] = value.toNumber();
        } else {
          properties[key] = value;
        }
      });
      
      const nodeData = {
        id: properties.name,
        label: properties.name,
        ...properties
      };
      
      if (!nodeMap.has(nodeData.id)) {
        nodes.push(nodeData);
        nodeMap.set(nodeData.id, true);
      }

      const rels = record.get("relationships");
      rels.forEach((rel: any) => {
        if (rel.rel && rel.node) {
          // Convert relationship properties
          const relProps: Record<string, any> = {};
          if (rel.rel.properties) {
            Object.keys(rel.rel.properties).forEach(key => {
              const value = rel.rel.properties[key];
              if (value && typeof value === 'object' && 'toNumber' in value) {
                relProps[key] = value.toNumber();
              } else if (typeof value === 'boolean') {
                relProps[key] = value;
              } else {
                relProps[key] = value;
              }
            });
          }
          
          links.push({
            source: node.properties.name,
            target: rel.node.properties.name,
            type: rel.rel.type,
            ...relProps
          });
        }
      });
    });

    return { success: true, data: { nodes, links } };
  } catch (error: any) {
    return { success: false, message: error.message, data: { nodes: [], links: [] } };
  } finally {
    await session.close();
  }
}
