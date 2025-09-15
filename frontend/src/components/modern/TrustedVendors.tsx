import { Star, TrendingUp, Users, Award } from 'lucide-react';
import { useEffect, useState } from 'react';

const TrustedVendors = () => {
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

    const element = document.getElementById('trusted-vendors');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const vendors = [
    { name: 'Sharma Electronics', category: 'Electronics', revenue: '₹12L+', customers: '2.8K+' },
    { name: 'Fashion Hub', category: 'Clothing', revenue: '₹8.5L+', customers: '1.9K+' },
    { name: 'Spice Garden', category: 'Restaurant', revenue: '₹15L+', customers: '3.2K+' },
    { name: 'Tech Solutions', category: 'IT Services', revenue: '₹22L+', customers: '1.5K+' },
    { name: 'Beauty Palace', category: 'Salon', revenue: '₹6.8L+', customers: '2.1K+' },
    { name: 'Auto Care', category: 'Automotive', revenue: '₹18L+', customers: '1.7K+' }
  ];

  const testimonials = [
    {
      name: 'Rajesh Sharma',
      business: 'Sharma Electronics',
      image: 'RS',
      rating: 5,
      text: 'BillBox increased our repeat customers by 45% in just 3 months. The WhatsApp campaigns are incredibly effective.',
      revenue: '₹12L+ additional revenue'
    },
    {
      name: 'Priya Patel',
      business: 'Fashion Hub',
      image: 'PP',
      rating: 5,
      text: 'Customer insights from BillBox helped us optimize our inventory and increase average order value by 30%.',
      revenue: '₹8.5L+ additional revenue'
    },
    {
      name: 'Amit Kumar',
      business: 'Spice Garden',
      image: 'AK',
      rating: 5,
      text: 'Digital bills and automated campaigns transformed our customer engagement. Highly recommended!',
      revenue: '₹15L+ additional revenue'
    }
  ];

  return (
    <section id="trusted-vendors" className="py-20 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-yellow-500/5 to-orange-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-green-500/5 to-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 mb-6">
            <Award className="w-4 h-4 text-yellow-400 mr-2" />
            <span className="text-sm font-medium text-yellow-300">Trusted by 500+ Businesses</span>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Join Successful
            <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent"> Vendors</span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See how businesses across industries are growing with BillBox
          </p>
        </div>

        {/* Stats Section */}
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-white mb-2">500+</div>
            <div className="text-gray-400">Active Vendors</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-white mb-2">2M+</div>
            <div className="text-gray-400">Bills Digitized</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-white mb-2">₹50Cr+</div>
            <div className="text-gray-400">Revenue Generated</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-white mb-2">4.9★</div>
            <div className="text-gray-400">Average Rating</div>
          </div>
        </div>

        {/* Vendor Showcase */}
        <div className={`mb-16 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Businesses Growing with BillBox
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vendors.map((vendor, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 group"
              >
                {/* Vendor Avatar */}
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">
                      {vendor.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="text-white font-semibold">{vendor.name}</div>
                    <div className="text-gray-400 text-sm">{vendor.category}</div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-lg border border-green-500/20">
                    <div className="text-white font-bold">{vendor.revenue}</div>
                    <div className="text-green-400 text-xs">Revenue</div>
                  </div>
                  <div className="text-center p-3 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-lg border border-blue-500/20">
                    <div className="text-white font-bold">{vendor.customers}</div>
                    <div className="text-blue-400 text-xs">Customers</div>
                  </div>
                </div>

                {/* Success Badge */}
                <div className="mt-4 flex items-center justify-center">
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20">
                    <Star className="w-3 h-3 text-yellow-400 mr-1" />
                    <span className="text-yellow-300 text-xs font-medium">Success Story</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            What Our Vendors Say
          </h3>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/50 to-slate-700/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-600/30 hover:border-slate-500/50 transition-all duration-300"
              >
                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-gray-300 mb-6 leading-relaxed">
                  "{testimonial.text}"
                </blockquote>

                {/* Revenue Impact */}
                <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-lg p-3 mb-6 border border-green-500/20">
                  <div className="flex items-center">
                    <TrendingUp className="w-4 h-4 text-green-400 mr-2" />
                    <span className="text-green-300 font-semibold text-sm">{testimonial.revenue}</span>
                  </div>
                </div>

                {/* Author */}
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">{testimonial.image}</span>
                  </div>
                  <div>
                    <div className="text-white font-semibold">{testimonial.name}</div>
                    <div className="text-gray-400 text-sm">{testimonial.business}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Industry Recognition */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-2xl p-8 border border-slate-600/30 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-6">
              Industry Recognition
            </h3>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div className="text-white font-semibold mb-2">Best SaaS Platform</div>
                <div className="text-gray-400 text-sm">Retail Tech Awards 2024</div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="text-white font-semibold mb-2">Customer Choice</div>
                <div className="text-gray-400 text-sm">SMB Excellence 2024</div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <div className="text-white font-semibold mb-2">Fastest Growing</div>
                <div className="text-gray-400 text-sm">Startup India 2024</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedVendors;
