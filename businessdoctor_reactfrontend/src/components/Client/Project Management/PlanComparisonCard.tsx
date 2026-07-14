
import { Link } from "react-router";

const CompactPlanComparison = () => {
  const basicFeatures = ["AI Chat for business plans"];

  const proFeatures = [
    "AI Chat for business plans",
    "1-on-1 Coach Guidance",
    "Priority 24/7 support",
    "Personalized growth strategies",
    "Real-world validation & feedback",
  ];

  return (
    <div className="max-w-4xl mx-auto p-8 h-4xl ">
      <div className="bg-white rounded-2xl shadow-xl border border-purple-200 overflow-hidden bg-gradient-to-br from-purple-200 to-blue-200 dark:text-white dark:shadow-lg dark:shadow-white">
        {/* Compact Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-500 p-4 text-center relative">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-blue-400/20"></div>
          <div className="relative z-10">
            <div className="w-6 h-6 mx-auto mb-2 flex items-center justify-center bg-white/20 rounded text-white">
              🔒
            </div>
            <h1 className="text-xl font-bold text-white mb-1">Upgrade Plan</h1>
            <p className="text-purple-100 text-sm">
              Current: <span className="font-semibold">Basic</span>
            </p>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-2 gap-4 p-4 ">
          {/* Basic Plan */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-8 h-8 bg-purple-100 rounded-lg mb-2 text-purple-600">
              👥
            </div>
            <h3 className="font-bold text-slate-900 mb-1 ">Basic</h3>
            <span className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded-full font-medium">
              CURRENT
            </span>
            <div className="mt-3 space-y-2">
              {basicFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center text-xs text-slate-600  "
                >
                  <span className="w-3 h-3 text-slate-400 mr-2 flex-shrink-0">
                    ✓
                  </span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pro Plan */}
          <div className="text-center bg-gradient-to-br from-purple-300 to-blue-300 rounded-xl p-3 relative border border-purple-100">
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
              <div className="bg-gradient-to-r from-purple-400 to-blue-400 text-white text-xs px-2 py-1 rounded-full font-bold flex items-center">
                ✨ RECOMMENDED
              </div>
            </div>

            <div className="mt-2">
              <div className="inline-flex items-center justify-center w-8 h-8 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg mb-2 text-purple-600">
                👑
              </div>
              <h3 className="font-bold text-slate-900 mb-1">Pro</h3>
              <div className="text-2xl font-bold text-slate-900 mb-1">$200</div>

              <div className="space-y-1 mb-3">
                {proFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center text-xs text-slate-700"
                  >
                    <span className="w-3 h-3 text-purple-500 mr-2 flex-shrink-0">
                      ✓
                    </span>
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <Link to={"/prices"}>
                <button className="w-full bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg text-sm flex items-center justify-center group cursor-pointer">
                  <span className="mr-2">👑</span>
                  Upgrade
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </button>
              </Link>
              <p className="text-xs text-slate-500 mt-2">
                No credit card • Cancel anytime
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-4 py-3 text-center bg-gradient-to-br from-purple-200 to-blue-200">
          <p className="text-xs text-purple-600 font-medium">
            Join 50,000+ professionals worldwide
          </p>
        </div>
      </div>
    </div>
  );
};

export default CompactPlanComparison;
