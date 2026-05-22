/**
 * B2B China Sourcing & Cargo - Type Declarations
 */

export interface SourcingAnalysis {
  chinaWholesalePriceCNY: string;
  cargoShippingEstUSDPerKg: string;
  customsDutyComplexity: string;
  minimumOrderQuantity: string;
  optimalRetailPriceUSD: string;
  estimatedProfitMarginPercent: string;
  sourcingFeasibilityScore: number;
  feasibilityVerdict: string;
  competitiveEdgeTip: string;
  recommendedFactoriesCount: string;
}

export interface RFQSubmission {
  id: string;
  productName: string;
  estimatedWeightKg: number;
  quantity?: string;
  shippingMethod: 'air' | 'sea';
  destinationCountry: string;
  contactChannel: 'whatsapp' | 'email';
  contactValue: string;
  productRefUrl?: string;
  additionalRequests?: string;
  status: 'submitted' | 'analyzing' | 'sourcing_factories' | 'offering_quote' | 'completed';
  submittedAt: string;
}

export interface CompetitorMetric {
  featureName: string;
  ourSourcing: string;
  standardCargoBD: string;
  traditionalAgents: string;
  highlight: 'us' | 'equal' | 'poor';
}

export interface CoreServiceItem {
  id: string;
  title: string;
  description: string;
  bulletPoints: string[];
  durationEstimate: string;
}

export interface SourcingStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  description: string;
  timeline: string;
  responsibility: string;
}
