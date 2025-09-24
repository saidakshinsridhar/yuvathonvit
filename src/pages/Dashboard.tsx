import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Import entity classes for fetching data
import { Project } from "@/services/Project";
import { AnalysisInsight } from "@/services/AnalysisInsight";
import { InvestorSignal } from "@/services/InvestorSignal";

// Import TypeScript types for state
import type { Project as ProjectType } from "@/services/Project";
import type { AnalysisInsight as InsightType } from "@/services/AnalysisInsight";
import type { InvestorSignal as SignalType } from "@/services/InvestorSignal";

// Import UI Components
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
// Removed import of createPageUrl due to missing module

// Import Icons
import { 
  Brain, TrendingUp, Users, Leaf, Plus, ArrowRight, Zap,
  Target, Activity, AlertTriangle, CheckCircle, Clock
} from "lucide-react";
import { createPageUrl } from "./utils/utils";

export default function Dashboard() {
  // Strongly type the state with our interfaces
  const [projects, setProjects] = useState<ProjectType[]>([]);
  const [insights, setInsights] = useState<InsightType[]>([]);
  const [signals, setSignals] = useState<SignalType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [projectsData, insightsData, signalsData] = await Promise.all([
        Project.list('-updated_date', 5),
        AnalysisInsight.list('-created_date', 10),
        InvestorSignal.list('-date_detected', 5)
      ]);
      
      setProjects(projectsData);
      setInsights(insightsData);
      setSignals(signalsData);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getOverallStats = () => {
    const avgFundingProb = projects.reduce((sum, p) => sum + (p.funding_probability || 0), 0) / (projects.length || 1);
    const avgSustainabilityScore = projects.reduce((sum, p) => sum + (p.sustainability_score || 0), 0) / (projects.length || 1);
    const avgMarketReadiness = projects.reduce((sum, p) => sum + (p.market_readiness || 0), 0) / (projects.length || 1);
    
    return {
      totalProjects: projects.length,
      avgFundingProb: Math.round(avgFundingProb),
      avgSustainabilityScore: Math.round(avgSustainabilityScore),
      avgMarketReadiness: Math.round(avgMarketReadiness),
      activeAnalyses: projects.filter(p => p.ai_analysis_status === 'analyzing').length
    };
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Zap className="w-12 h-12 text-blue-500 animate-pulse mx-auto mb-4" />
          <p className="text-lg font-semibold text-slate-700">Loading Dashboard...</p>
        </div>
      </div>
    );
  }
  
  const stats = getOverallStats();

  return (
    <div className="p-6 space-y-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">AI Dashboard</h1>
            <p className="text-slate-600">Your startup validation command center</p>
          </div>
          <div className="flex gap-3">
            <Link to={createPageUrl("AIAgent")}>
              <Button variant="outline" className="gap-2">
                <Brain className="w-4 h-4" />
                Ask AI Agent
              </Button>
            </Link>
            <Link to={createPageUrl("Projects")}>
              <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
                <Plus className="w-4 h-4" />
                New Project
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-blue-100 text-sm font-medium">Funding Probability</p>
                            <p className="text-3xl font-bold">{stats.avgFundingProb}%</p>
                        </div>
                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                    </div>
                    <Progress value={stats.avgFundingProb} className="h-2 bg-blue-400/30 [&>div]:bg-white" />
                </CardContent>
            </Card>
            <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-emerald-100 text-sm font-medium">Sustainability Score</p>
                            <p className="text-3xl font-bold">{stats.avgSustainabilityScore}%</p>
                        </div>
                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                            <Leaf className="w-6 h-6" />
                        </div>
                    </div>
                    <Progress value={stats.avgSustainabilityScore} className="h-2 bg-emerald-400/30 [&>div]:bg-white" />
                </CardContent>
            </Card>
            <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-purple-100 text-sm font-medium">Market Readiness</p>
                            <p className="text-3xl font-bold">{stats.avgMarketReadiness}%</p>
                        </div>
                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                            <Target className="w-6 h-6" />
                        </div>
                    </div>
                    <Progress value={stats.avgMarketReadiness} className="h-2 bg-purple-400/30 [&>div]:bg-white" />
                </CardContent>
            </Card>
            <Card className="border-0 shadow-lg bg-white">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-slate-500 text-sm font-medium">Active Projects</p>
                            <p className="text-3xl font-bold text-slate-900">{stats.totalProjects}</p>
                        </div>
                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                            <Activity className="w-6 h-6 text-slate-600" />
                        </div>
                    </div>
                    <div className="flex items-center gap-2 mt-4">
                        <span className="text-xs text-slate-500">{stats.activeAnalyses} analyzing</span>
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse ml-auto"></div>
                    </div>
                </CardContent>
            </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Projects */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-slate-900">
                    <Activity className="w-5 h-5 text-blue-600" />
                    Recent Projects
                  </CardTitle>
                  <Link to={createPageUrl("Projects")}>
                    <Button variant="ghost" size="sm" className="gap-1 text-blue-600 hover:text-blue-700">
                      View All
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                {projects.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Plus className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">No projects yet</h3>
                    <p className="text-slate-500 mb-6">Create your first startup project to get AI-powered insights</p>
                    <Link to={createPageUrl("Projects")}>
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        <Plus className="w-4 h-4 mr-2" />
                        Create Project
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {projects.map((project) => (
                      <div key={project.id} className="flex items-center justify-between p-4 rounded-lg bg-slate-50/50 hover:bg-slate-100 transition-colors duration-200">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2 flex-wrap">
                            <h4 className="font-semibold text-slate-900">{project.title}</h4>
                            <Badge variant="secondary" className="capitalize">
                              {project.stage}
                            </Badge>
                            {project.ai_analysis_status === 'analyzing' && (
                              <Badge className="bg-blue-100 text-blue-700 animate-pulse">
                                <Zap className="w-3 h-3 mr-1" />
                                Analyzing
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-slate-500 line-clamp-1">{project.description}</p>
                          <div className="flex items-center gap-4 mt-3">
                            <div className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                              <TrendingUp className="w-4 h-4 text-blue-500" />
                              <span>{project.funding_probability || 0}%</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                              <Leaf className="w-4 h-4 text-emerald-500" />
                              <span>{project.sustainability_score || 0}%</span>
                            </div>
                          </div>
                        </div>
                        <Button variant="ghost" size="icon" className="text-slate-500">
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                  <Brain className="w-5 h-5 text-purple-600" />
                  AI Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {insights.slice(0, 3).map((insight, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        insight.priority === 'critical' ? 'bg-red-100 text-red-600' :
                        insight.priority === 'high' ? 'bg-amber-100 text-amber-600' :
                        'bg-blue-100 text-blue-600'
                      }`}>
                        {insight.priority === 'critical' ? <AlertTriangle className="w-4 h-4" /> :
                         insight.priority === 'high' ? <Clock className="w-4 h-4" /> :
                         <CheckCircle className="w-4 h-4" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 line-clamp-2">{insight.title}</p>
                        <p className="text-xs text-slate-500 mt-1 capitalize">{insight.insight_type.replace('_', ' ')}</p>
                      </div>
                    </div>
                  ))}
                  {insights.length === 0 && (
                    <div className="text-center py-4">
                      <p className="text-sm text-slate-500">No insights yet. Create a project to get AI analysis.</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                  <Users className="w-5 h-5 text-green-600" />
                  Investor Signals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {signals.slice(0, 3).map((signal, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{signal.investor_name}</p>
                        <p className="text-xs text-slate-500 capitalize">{signal.signal_type.replace('_', ' ')}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline" className={
                          signal.signal_strength >= 80 ? 'border-green-300 text-green-700 bg-green-50' :
                          signal.signal_strength >= 60 ? 'border-amber-300 text-amber-700 bg-amber-50' :
                          'border-slate-300 text-slate-700 bg-slate-50'
                        }>
                          {signal.signal_strength}%
                        </Badge>
                      </div>
                    </div>
                  ))}
                  {signals.length === 0 && (
                    <div className="text-center py-4">
                      <p className="text-sm text-slate-500">No signals detected yet.</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}