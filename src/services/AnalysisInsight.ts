/**
 * TypeScript interface for the AnalysisInsight entity based on your schema.
 */
export interface AnalysisInsight {
    project_id: string;
    insight_type:
      | "market_analysis"
      | "risk_assessment"
      | "opportunity"
      | "sustainability"
      | "funding"
      | "timing";
    title: string;
    content: string;
    confidence_score?: number;
    priority?: "low" | "medium" | "high" | "critical";
    actionable?: boolean;
    created_date: Date; // Internal field for sorting
  }
  
  /**
   * Class to simulate fetching AnalysisInsight data.
   */
  export class AnalysisInsight {
    static async list(sort: string, limit: number): Promise<AnalysisInsight[]> {
      console.log(`Fetching ${limit} insights sorted by ${sort}`);
  
      const mockInsights: AnalysisInsight[] = [
        {
          project_id: 'proj_3',
          insight_type: 'risk_assessment',
          title: 'High market saturation identified for ConnectSphere VR.',
          content: 'The VR collaboration space is crowded. To succeed, ConnectSphere must differentiate by targeting a specific niche, like educational institutions, rather than general corporate use.',
          confidence_score: 95,
          priority: 'critical',
          actionable: true,
          created_date: new Date('2025-09-25T02:10:00Z'),
        },
        {
          project_id: 'proj_1',
          insight_type: 'opportunity',
          title: 'Patent opportunity detected for QuantumLeap AI\'s core algorithm.',
          content: 'Our analysis indicates the quantum optimization algorithm is novel. Filing a patent could create a significant competitive moat and increase the project\'s valuation.',
          confidence_score: 92,
          priority: 'high',
          actionable: true,
          created_date: new Date('2025-09-24T18:00:00Z'),
        },
        {
          project_id: 'proj_2',
          insight_type: 'sustainability',
          title: 'EcoGrow could achieve 15% better water efficiency.',
          content: 'By integrating a closed-loop water recycling system, EcoGrow can reduce consumption by an additional 15%, boosting its sustainability score and appeal to eco-conscious consumers.',
          confidence_score: 88,
          priority: 'medium',
          actionable: false,
          created_date: new Date('2025-09-24T11:00:00Z'),
        },
      ];
  
      // Simulate network delay
      return new Promise(resolve => setTimeout(() => resolve(mockInsights.slice(0, limit)), 500));
    }
  }