import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ExternalLink, FileText } from "lucide-react";
import introanal from "@/assets/Module/introanal.png";
import basicStats from "@/assets/Module/Basic-Statistics-Concepts.png";
import decisionTrees from "@/assets/Module/Decision-Trees-2.webp";
import regression from "@/assets/Module/regression.png";
import timeSeries from "@/assets/Module/time series.png";
import baggingBoosting from "@/assets/Module/bagging and boosting.jpg";
import clustering from "@/assets/Module/clustering.png";
import deepLearning from "@/assets/Module/deep learning.jpg";
import crisis from "@/assets/Module/crisis.jpg";
import finance from "@/assets/Module/finance.jpg";
import economics from "@/assets/Module/economics.jpg";
import aiInventory from "@/assets/Module/AI in Inventory Management Systems.webp";
import swot from "@/assets/Module/swot.png";
import porter from "@/assets/Module/porter's 5 forces.jpg";
import gameTheory from "@/assets/Module/game theory.webp";

interface Module {
  title: string;
  thumbnail: string;
  description: string;
  content: string;
  contentLabel: string;
}

interface ModuleGroup {
  category: string;
  modules: Module[];
}

const moduleGroups: ModuleGroup[] = [
  {
    category: "Analytics",
    modules: [
      {
        title: "Introduction to Analytics",
        thumbnail: introanal,
        description: "Getting started with data-driven decision making and the analytical process.",
        content: "/Modules/Analytics/Intro_to_analytics.html",
        contentLabel: "Open Module",
      },
      {
        title: "Basic Statistics",
        thumbnail: basicStats,
        description: "Core statistical concepts every business analyst needs to know.",
        content: "/Modules/Analytics/Basic Stats.pdf",
        contentLabel: "Open PDF",
      },
      {
        title: "Decision Trees",
        thumbnail: decisionTrees,
        description: "Using tree-based models to make structured, interpretable decisions.",
        content: "/Modules/Analytics/Decision Trees.html",
        contentLabel: "Open Module",
      },
      {
        title: "Regression Models",
        thumbnail: regression,
        description: "Predictive modelling through linear and logistic regression techniques.",
        content: "/Modules/Analytics/Regression Module.pdf",
        contentLabel: "Open PDF",
      },
      {
        title: "Time Series",
        thumbnail: timeSeries,
        description: "Analyzing temporal data and forecasting future trends with autoregression.",
        content: "/Modules/Analytics/Time Series and Autoregression.pdf",
        contentLabel: "Open PDF",
      },
      {
        title: "Bagging and Boosting",
        thumbnail: baggingBoosting,
        description: "Ensemble methods that combine weak learners to build strong models.",
        content: "/Modules/Analytics/bagging_boosting.html",
        contentLabel: "Open Module",
      },
      {
        title: "Clustering",
        thumbnail: clustering,
        description: "Unsupervised learning techniques to group similar data points.",
        content: "/Modules/Analytics/Clustering.pdf",
        contentLabel: "Open PDF",
      },
      {
        title: "Deep Learning",
        thumbnail: deepLearning,
        description: "Neural networks and advanced architectures for complex problems.",
        content: "/Modules/Analytics/dl.html",
        contentLabel: "Open Module",
      },
    ],
  },
  {
    category: "Finance",
    modules: [
      {
        title: "2008 Financial Crisis",
        thumbnail: crisis,
        description: "Understanding the causes, mechanics, and aftermath of the 2008 meltdown.",
        content: "/Modules/Finance/2008 Financial Crisis.pdf",
        contentLabel: "Open PDF",
      },
      {
        title: "Finance 101",
        thumbnail: finance,
        description: "Foundational finance concepts from money markets to valuation.",
        content: "/Modules/Finance/FInance_101.html",
        contentLabel: "Open Module",
      },
      {
        title: "ECON 101",
        thumbnail: economics,
        description: "Essential economic principles linking macro and micro theory to business.",
        content: "/Modules/Finance/ECON_101.pdf",
        contentLabel: "Open PDF",
      },
    ],
  },
  {
    category: "Strategy",
    modules: [
      {
        title: "AI in Inventory Management",
        thumbnail: aiInventory,
        description: "How artificial intelligence is transforming inventory and supply decisions.",
        content: "/Modules/Strategy/AI_in_Inventory_Management.html",
        contentLabel: "Open Module",
      },
      {
        title: "SWOT Analysis",
        thumbnail: swot,
        description: "Evaluating strengths, weaknesses, opportunities, and threats strategically.",
        content: "/Modules/Strategy/SWOT_Analysis.html",
        contentLabel: "Open Module",
      },
      {
        title: "Porter's Five Forces",
        thumbnail: porter,
        description: "Analyzing industry competition through Porter's classic framework.",
        content: "/Modules/Strategy/Porter's_five_forces.html",
        contentLabel: "Open Module",
      },
      {
        title: "Game Theory",
        thumbnail: gameTheory,
        description: "Strategic decision-making through the lens of game-theoretic models.",
        content: "/Modules/Strategy/Game_theory.html",
        contentLabel: "Open Module",
      },
    ],
  },
];

const ModulesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <p className="text-primary font-body text-sm uppercase tracking-widest mb-3">Learning Paths</p>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-4">
              Our <span className="accent-text">Modules</span>
            </h1>
            <div className="section-divider mb-6" />
            <p className="text-foreground/60 font-body max-w-2xl mx-auto">
              Structured learning programs designed to build business acumen from the ground up.
            </p>
          </div>

          <div className="max-w-5xl mx-auto space-y-20">
            {moduleGroups.map((group) => (
              <div key={group.category}>
                <div className="flex items-center gap-4 mb-10">
                  <h2 className="text-3xl md:text-4xl font-display font-bold">{group.category}</h2>
                  <div className="section-divider flex-1" />
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {group.modules.map((mod) => (
                    <a
                      key={mod.title}
                      href={mod.content}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-glass rounded-xl overflow-hidden group hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 flex flex-col"
                    >
                      <div className="h-36 overflow-hidden">
                        <img
                          src={mod.thumbnail}
                          alt={mod.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <h3 className="font-display font-bold text-base mb-2 group-hover:text-primary transition-colors">
                          {mod.title}
                        </h3>
                        <p className="text-foreground/50 font-body text-xs leading-relaxed mb-4 flex-1">
                          {mod.description}
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-xs font-body uppercase tracking-wider text-primary">
                          {mod.content.includes(".pdf") ? (
                            <FileText size={12} />
                          ) : (
                            <ExternalLink size={12} />
                          )}
                          {mod.contentLabel}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ModulesPage;