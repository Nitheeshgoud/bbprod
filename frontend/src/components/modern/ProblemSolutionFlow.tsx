import { ArrowRight, FileText, Smartphone, BarChart3, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

const ProblemSolutionFlow = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('problem-solution');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="problem-solution" className="py-20 bg-gradient-to-b from-slate-900 to-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-green-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            The Paper Bill
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent"> Problem</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Every paper bill is a missed opportunity. Here's how BillBox transforms your business.
          </p>
        </div>

        {/* Problem → Solution Flow */}
        <div className="max-w-6xl mx-auto">
          {/* Before (Problem) */}
          <div className={`mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-center mb-8">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
                <span className="text-red-400 font-semibold">BEFORE: The Old Way</span>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-red-500/5 to-orange-500/5 rounded-2xl p-6 border border-red-500/10 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <img src="/images/problem-paper-bills.svg" alt="Messy paper bills" className="w-full h-full object-cover" />
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center mb-4">
                    <FileText className="w-6 h-6 text-red-400" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">Paper Bills</h3>
                  <p className="text-gray-400 text-sm">Customers lose receipts, no digital record, zero engagement after purchase</p>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-red-500/5 to-orange-500/5 rounded-2xl p-6 border border-red-500/10 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <img src="/images/problem-no-insights.svg" alt="Empty analytics dashboard" className="w-full h-full object-cover" />
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center mb-4">
                    <BarChart3 className="w-6 h-6 text-red-400" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">No Insights</h3>
                  <p className="text-gray-400 text-sm">Zero customer data, no analytics, impossible to track repeat customers</p>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-red-500/5 to-orange-500/5 rounded-2xl p-6 border border-red-500/10 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <img src="/images/problem-lost-customers.svg" alt="Empty store with no customers" className="w-full h-full object-cover" />
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center mb-4">
                    <Smartphone className="w-6 h-6 text-red-400" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">Lost Customers</h3>
                  <p className="text-gray-400 text-sm">No way to re-engage, send offers, or build lasting relationships</p>
                </div>
              </div>
            </div>
          </div>

          {/* Transformation Arrow */}
          <div className="flex justify-center mb-16">
            <div className={`bg-gradient-to-r from-blue-600 to-purple-600 rounded-full p-4 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
              <ArrowRight className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* After (Solution) */}
          <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-center mb-8">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 mb-4">
                <Zap className="w-4 h-4 text-green-400 mr-2" />
                <span className="text-green-400 font-semibold">AFTER: The BillBox Way</span>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 group relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center opacity-15">
                  <img src="/images/solution-whatsapp-ebills.svg" alt="WhatsApp e-bill delivery" className="w-full h-full object-cover" />
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Smartphone className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">Digital E-Bills</h3>
                  <p className="text-gray-300 text-sm">Instant WhatsApp delivery, permanent digital records, enhanced customer experience</p>
                  <div className="mt-4 text-xs text-blue-400 font-medium">+95% Customer Satisfaction</div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 group relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center opacity-15">
                  <img src="/images/solution-analytics-dashboard.svg" alt="Real-time analytics dashboard" className="w-full h-full object-cover" />
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <BarChart3 className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">Real-Time Analytics</h3>
                  <p className="text-gray-300 text-sm">Customer insights, purchase patterns, revenue tracking, growth metrics</p>
                  <div className="mt-4 text-xs text-purple-400 font-medium">+300% Data Visibility</div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl p-6 border border-green-500/20 hover:border-green-500/40 transition-all duration-300 group relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center opacity-15">
                  <img src="/images/solution-smart-campaigns.svg" alt="Smart WhatsApp campaigns" className="w-full h-full object-cover" />
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Zap className="w-6 h-6 text-green-400" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">Smart Campaigns</h3>
                  <p className="text-gray-300 text-sm">Automated WhatsApp marketing, personalized offers, customer retention</p>
                  <div className="mt-4 text-xs text-green-400 font-medium">+45% Repeat Customers</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-2xl text-white font-semibold mb-4">
            Ready to transform your business?
          </p>
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-white font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 cursor-pointer group">
            See BillBox in Action
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionFlow;
