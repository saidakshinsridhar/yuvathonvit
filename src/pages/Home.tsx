 
import { Link } from "react-router-dom";
import { createPageUrl } from "./utils/utils";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { 
  Brain, 
  TrendingUp, 
  Users, 
  Leaf, 
  ArrowRight, 
  Zap, 
  
  
  Play
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/20">
      {/* Navigation */}
      <nav className="border-b border-slate-200/60 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-slate-900 text-xl">VisionArc</h1>
                <p className="text-xs text-slate-500 -mt-0.5">AI Startup Validation</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link to={createPageUrl("Dashboard")}>
                <Button className="bg-blue-600 hover:bg-blue-700 shadow-lg">
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-6 bg-blue-50 text-blue-700 border-blue-200 px-4 py-2 text-sm font-medium">
              <Zap className="w-4 h-4 mr-2" />
              Powered by Advanced AI
            </Badge>
            
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-8 leading-tight">
              Validate Your Startup
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                Before You Build
              </span>
            </h1>
            
            <p className="text-xl text-slate-600 mb-12 leading-relaxed max-w-3xl mx-auto">
              VisionArc uses cutting-edge AI to predict startup success, analyze market timing, 
              match you with investors, and assess environmental impact—all before you write a single line of code.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link to={createPageUrl("Dashboard")}>
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 shadow-xl px-8 py-4 text-lg">
                  Start AI Analysis
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-slate-300 px-8 py-4 text-lg group">
                <Play className="w-5 h-5 mr-2 group-hover:text-blue-600" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-900">94%</div>
                <div className="text-sm text-slate-500 mt-1">Prediction Accuracy</div>
              </div>
              <div className="text-center border-x border-slate-200">
                <div className="text-3xl font-bold text-slate-900">$2.1M</div>
                <div className="text-sm text-slate-500 mt-1">Avg. Funding Raised</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-900">48hr</div>
                <div className="text-sm text-slate-500 mt-1">Analysis Time</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating Cards */}
        <div className="absolute top-1/4 right-8 hidden xl:block animate-pulse">
          <Card className="w-64 shadow-xl bg-white/90 backdrop-blur">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="text-sm font-semibold">Sustainability Score</div>
              </div>
              <div className="text-2xl font-bold text-emerald-600">92/100</div>
              <div className="text-xs text-slate-500 mt-1">Carbon negative by year 2</div>
            </CardContent>
          </Card>
        </div>

        <div className="absolute top-1/3 left-8 hidden xl:block animate-pulse" style={{animationDelay: '1s'}}>
          <Card className="w-64 shadow-xl bg-white/90 backdrop-blur">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-sm font-semibold">Funding Probability</div>
              </div>
              <div className="text-2xl font-bold text-blue-600">87%</div>
              <div className="text-xs text-slate-500 mt-1">Series A within 18 months</div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-slate-100 text-slate-700 border-slate-200">
              Core Features
            </Badge>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Everything You Need to Validate Your Vision
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Our AI-powered platform provides comprehensive analysis across all critical success factors
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Brain,
                title: "AI Agent",
                description: "Conversational AI that understands your startup and provides personalized insights",
                color: "blue"
              },
              {
                icon: TrendingUp,
                title: "Predictive Analytics",
                description: "Forecast success probability, optimal timing, and potential risks with 94% accuracy",
                color: "emerald"
              },
              {
                icon: Users,
                title: "Investor Matching",
                description: "Real-time signals from 10,000+ investors, with AI-powered compatibility scoring",
                color: "purple"
              },
              {
                icon: Leaf,
                title: "Impact Assessment",
                description: "Quantify environmental impact and discover sustainability opportunities",
                color: "green"
              }
            ].map((feature, index) => (
              <Card key={index} className="p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur group">
                <CardContent className="p-0">
                  <div className={`w-12 h-12 bg-${feature.color}-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className={`w-6 h-6 text-${feature.color}-600`} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-emerald-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Validate Your Vision?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Join thousands of entrepreneurs who've used VisionArc to turn ideas into funded, sustainable companies.
          </p>
          <Link to={createPageUrl("Dashboard")}>
            <Button size="lg" variant="outline" className="bg-white text-blue-600 hover:bg-blue-50 border-0 px-12 py-4 text-lg font-semibold shadow-xl">
              Start Your Analysis
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-white text-xl">VisionArc</h3>
            </div>
            <p className="text-slate-400 max-w-md mx-auto">
              Revolutionizing startup validation through AI-powered insights and predictive analytics.
            </p>
            <div className="mt-8 text-xs text-slate-500">
              © 2024 VisionArc. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}