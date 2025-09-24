/**
 * TypeScript interface for the InvestorSignal entity based on your schema.
 */
export interface InvestorSignal {
    investor_name: string;
    signal_type:
      | "interest"
      | "funding_round"
      | "portfolio_expansion"
      | "market_focus"
      | "geographic_expansion";
    industry_focus: string;
    signal_strength: number;
    funding_range?: string;
    geographic_focus?: string;
    source?: string;
    date_detected?: string; // "YYYY-MM-DD" format
  }
  
  /**
   * Class to simulate fetching InvestorSignal data.
   */
  export class InvestorSignal {
    static async list(sort: string, limit: number): Promise<InvestorSignal[]> {
      console.log(`Fetching ${limit} signals sorted by ${sort}`);
      
      const mockSignals: InvestorSignal[] = [
        {
          investor_name: 'Sequoia Capital',
          signal_type: 'market_focus',
          industry_focus: 'ai',
          signal_strength: 85,
          funding_range: '$5M - $20M',
          geographic_focus: 'Global',
          source: 'Internal Analysis',
          date_detected: '2025-09-24',
        },
        {
          investor_name: 'Andreessen Horowitz',
          signal_type: 'portfolio_expansion',
          industry_focus: 'technology',
          signal_strength: 78,
          funding_range: '$10M - $50M',
          geographic_focus: 'North America',
          source: 'VC Weekly Newsletter',
          date_detected: '2025-09-22',
        },
        {
          investor_name: 'Y Combinator',
          signal_type: 'interest',
          industry_focus: 'sustainability',
          signal_strength: 92,
          funding_range: '$500K',
          geographic_focus: 'Global (Remote)',
          source: 'TechCrunch',
          date_detected: '2025-09-20',
        },
      ];
  
      // Simulate network delay
      return new Promise(resolve => setTimeout(() => resolve(mockSignals.slice(0, limit)), 500));
    }
  }