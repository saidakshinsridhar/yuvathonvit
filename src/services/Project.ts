/**
 * TypeScript interface for the Project entity based on your schema.
 */
export interface Project {
    id: string; // Internal ID for React keys
    title: string;
    description: string;
    industry:
      | "technology"
      | "healthcare"
      | "fintech"
      | "ecommerce"
      | "sustainability"
      | "ai"
      | "biotech"
      | "energy"
      | "education"
      | "entertainment"
      | "other";
    stage?: "idea" | "validation" | "development" | "launch" | "growth";
    funding_goal?: number;
    team_size?: number;
    target_market?: string;
    sustainability_focus?: boolean;
    ai_analysis_status?: "pending" | "analyzing" | "completed";
    funding_probability?: number;
    sustainability_score?: number;
    market_readiness?: number;
    updated_date: Date; // Internal field for sorting
  }
  
  /**
   * Class to simulate fetching Project data.
   */
  export class Project {
    static async list(sort: string, limit: number): Promise<Project[]> {
      console.log(`Fetching ${limit} projects sorted by ${sort}`);
  
      const mockProjects: Project[] = [
        {
          id: 'proj_1',
          title: 'QuantumLeap AI',
          description: 'A platform for developing and deploying quantum machine learning models.',
          industry: 'ai',
          stage: 'idea',
          funding_goal: 5000000,
          team_size: 8,
          target_market: 'Enterprise R&D in pharmaceuticals and finance',
          sustainability_focus: false,
          ai_analysis_status: 'completed',
          funding_probability: 87,
          sustainability_score: 92,
          market_readiness: 75,
          updated_date: new Date('2025-09-24T14:00:00Z'),
        },
        {
          id: 'proj_2',
          title: 'EcoGrow Hydroponics',
          description: 'Automated home hydroponics systems for sustainable urban farming.',
          industry: 'sustainability',
          stage: 'validation',
          funding_goal: 1500000,
          team_size: 5,
          target_market: 'Urban consumers interested in home gardening',
          sustainability_focus: true,
          ai_analysis_status: 'analyzing',
          funding_probability: 65,
          sustainability_score: 98,
          market_readiness: 60,
          updated_date: new Date('2025-09-25T01:00:00Z'),
        },
        {
          id: 'proj_3',
          title: 'ConnectSphere VR',
          description: 'A social VR platform for remote team collaboration and events.',
          industry: 'technology',
          stage: 'idea',
          funding_goal: 3000000,
          team_size: 12,
          target_market: 'Remote-first companies and virtual event organizers',
          sustainability_focus: false,
          ai_analysis_status: 'completed',
          funding_probability: 72,
          sustainability_score: 85,
          market_readiness: 68,
          updated_date: new Date('2025-09-23T10:30:00Z'),
        },
      ];
  
      // Simulate network delay
      return new Promise(resolve => setTimeout(() => resolve(mockProjects.slice(0, limit)), 500));
    }
  }
  