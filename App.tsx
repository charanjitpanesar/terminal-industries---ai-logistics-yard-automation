
import React, { useState } from 'react';
import { 
  ArrowRight, 
  ChevronDown, 
  Linkedin, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  Play,
  Globe,
  Users,
  TrendingUp,
  ShieldAlert
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { YardStatsChart } from './components/DataViz';
import { TEAM, FEATURES, CAPABILITIES, FAQS } from './constants';

const App: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen font-sans selection:bg-terminal-neon selection:text-terminal-deep">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-terminal-deep via-terminal-deep/80 to-terminal-deep"></div>
          <img 
            src="https://picsum.photos/1920/1080?random=10" 
            alt="Logistics Yard Background" 
            className="w-full h-full object-cover opacity-30 grayscale"
          />
          {/* Animated background elements */}
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-terminal-accent/20 blur-[120px] rounded-full animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-terminal-neon/10 blur-[120px] rounded-full animate-pulse-slow delay-1000"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-terminal-neon/10 border border-terminal-neon/20 text-terminal-neon text-xs font-bold uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terminal-neon opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-terminal-neon"></span>
              </span>
              AI-Native Yard Platform
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold font-heading leading-tight tracking-tight">
              The Yard of the Future — <span className="text-gradient">Reinvented.</span>
            </h1>
            <p className="text-lg md:text-xl text-terminal-muted leading-relaxed">
              AI-native systems transforming manual supply chain bottlenecks into strategic, automated operational advantage. Harness computer vision and real-time visibility for enterprise scale.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="px-8 py-4 bg-terminal-neon text-terminal-deep font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2">
                Request a Demo
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 border border-terminal-muted/30 hover:border-terminal-neon transition-colors text-terminal-silver font-bold rounded-full">
                Schedule ROI Consultation
              </button>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-terminal-neon to-terminal-accent rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative glass border border-terminal-muted/20 rounded-3xl p-4 overflow-hidden shadow-2xl">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 flex items-center justify-center">
                <img src="https://picsum.photos/1200/675?random=11" alt="AI Dashboard Preview" className="absolute inset-0 w-full h-full object-cover opacity-50" />
                <div className="z-10 bg-terminal-neon/90 p-4 rounded-full cursor-pointer hover:scale-110 transition-transform">
                  <Play className="fill-terminal-deep text-terminal-deep" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 h-24 glass rounded-xl border border-white/10 p-4 flex items-center gap-4 animate-float">
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-white/60 font-medium">REAL-TIME THROUGHPUT</span>
                      <span className="text-[10px] text-terminal-neon font-bold">+24.5%</span>
                    </div>
                    <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-3/4 bg-terminal-neon"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-terminal-deep border-y border-terminal-muted/5">
        <div className="container mx-auto px-6">
          <p className="text-center text-terminal-muted text-sm uppercase tracking-[0.2em] font-bold mb-12">Trusted by Global Enterprise Leaders</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {['RYDER', 'GARTNER', 'COCA-COLA', 'HP', 'MANHATTAN'].map(brand => (
              <span key={brand} className="text-2xl font-black text-terminal-silver tracking-tighter">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-terminal-accent/20 rounded-full blur-3xl"></div>
            <img 
              src="https://picsum.photos/600/800?random=12" 
              alt="Mission Vision" 
              className="rounded-3xl border border-terminal-muted/20 relative z-10"
            />
            <div className="absolute -bottom-8 -right-8 glass p-8 rounded-2xl border border-terminal-muted/20 z-20 hidden md:block max-w-[280px]">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-terminal-neon/10 flex items-center justify-center">
                  <Globe className="text-terminal-neon" />
                </div>
                <div>
                  <div className="text-2xl font-bold">99.9%</div>
                  <div className="text-xs text-terminal-muted uppercase font-bold">Global Accuracy</div>
                </div>
              </div>
              <p className="text-sm text-terminal-silver/70">Reinventing yard operations to set a new global industry standard for efficiency.</p>
            </div>
          </div>
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-terminal-neon font-bold uppercase tracking-widest text-sm">Mission & Vision</h2>
              <h3 className="text-4xl md:text-5xl font-bold font-heading">Defining the Future of Logistics Mobility.</h3>
            </div>
            <p className="text-lg text-terminal-muted leading-relaxed">
              At Terminal Industries, we believe manual yard bottlenecks are the biggest friction point in the modern supply chain. Our mission is to provide unprecedented efficiency, safety, and predictability in goods movement.
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-terminal-charcoal flex items-center justify-center">
                  <TrendingUp className="text-terminal-neon w-5 h-5" />
                </div>
                <h4 className="font-bold text-lg">Scalable Efficiency</h4>
                <p className="text-sm text-terminal-muted">Building systems that grow with your enterprise volume effortlessly.</p>
              </div>
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-terminal-charcoal flex items-center justify-center">
                  <ShieldAlert className="text-terminal-neon w-5 h-5" />
                </div>
                <h4 className="font-bold text-lg">Unmatched Safety</h4>
                <p className="text-sm text-terminal-muted">Computer vision alerts for security breaches and safety violations.</p>
              </div>
            </div>
            <div className="pt-6 border-t border-terminal-muted/10">
              <div className="flex gap-12">
                <div>
                  <div className="text-3xl font-bold text-terminal-silver">1M+</div>
                  <div className="text-xs text-terminal-muted uppercase font-bold mt-1">Trucks Processed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-terminal-silver">250+</div>
                  <div className="text-xs text-terminal-muted uppercase font-bold mt-1">Sites Automated</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Section - Terminal YOS */}
      <section id="product" className="py-24 bg-terminal-charcoal/30">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
            <h2 className="text-terminal-neon font-bold uppercase tracking-widest text-sm">Terminal YOS™</h2>
            <h3 className="text-4xl md:text-6xl font-extrabold font-heading">One Platform. Total Control.</h3>
            <p className="text-lg text-terminal-muted">The industry's first truly AI-native Yard Operating System, designed to replace fragmented legacy tools with intelligent automation.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                {FEATURES.map((feature, i) => (
                  <div key={i} className="glass p-8 rounded-3xl border border-terminal-muted/10 hover:border-terminal-neon/30 transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-terminal-deep flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      {feature.icon}
                    </div>
                    <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                    <p className="text-terminal-muted leading-relaxed">{feature.description}</p>
                  </div>
                ))}
              </div>
              <div className="glass p-8 rounded-3xl border border-terminal-muted/10">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h4 className="text-xl font-bold">Operational Performance</h4>
                    <p className="text-sm text-terminal-muted">Live insights from the Terminal Engine</p>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-[10px] font-bold uppercase">System: Optimal</div>
                </div>
                <YardStatsChart />
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-terminal-neon p-8 rounded-3xl text-terminal-deep flex flex-col justify-between h-full">
                <div className="space-y-6">
                  <h4 className="text-3xl font-extrabold leading-tight">Rapid Deployment. Exponential ROI.</h4>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 mt-0.5" />
                      <span className="font-bold">2-Week Implementation</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 mt-0.5" />
                      <span className="font-bold">Low IT Lift Architecture</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 mt-0.5" />
                      <span className="font-bold">Scalable SaaS Model</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 mt-0.5" />
                      <span className="font-bold">24/7 Enterprise Support</span>
                    </li>
                  </ul>
                </div>
                <button className="mt-12 w-full py-4 bg-terminal-deep text-terminal-silver rounded-2xl font-bold hover:opacity-90 transition-opacity">
                  Calculate Your ROI
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section id="features" className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-xl space-y-4">
              <h2 className="text-terminal-neon font-bold uppercase tracking-widest text-sm">Capabilities</h2>
              <h3 className="text-4xl md:text-5xl font-bold font-heading leading-tight">Beyond Asset Tracking. Predictive Intelligence.</h3>
            </div>
            <button className="text-terminal-neon font-bold flex items-center gap-2 group mb-2">
              View All Features <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CAPABILITIES.map((cap, i) => (
              <div key={i} className="group p-8 rounded-3xl bg-terminal-charcoal/50 border border-terminal-muted/10 hover:bg-terminal-charcoal transition-all">
                <div className="w-12 h-12 rounded-full border border-terminal-neon/30 text-terminal-neon flex items-center justify-center mb-6 group-hover:bg-terminal-neon group-hover:text-terminal-deep transition-all">
                  {cap.icon}
                </div>
                <h4 className="text-xl font-bold mb-3">{cap.title}</h4>
                <p className="text-sm text-terminal-muted leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>

          {/* How it works simple flow */}
          <div className="mt-24 p-12 glass rounded-[40px] border border-terminal-muted/10 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8">
               <div className="text-[120px] font-black text-white/[0.03] leading-none select-none">FLOW</div>
             </div>
             <div className="relative z-10 grid md:grid-cols-3 gap-12 text-center">
               <div className="space-y-4">
                 <div className="text-4xl font-black text-terminal-neon/20">01</div>
                 <h5 className="text-xl font-bold">Capture</h5>
                 <p className="text-terminal-muted">AI Computer Vision ingests high-resolution feeds from across the yard.</p>
               </div>
               <div className="space-y-4">
                 <div className="text-4xl font-black text-terminal-neon/20">02</div>
                 <h5 className="text-xl font-bold">Process</h5>
                 <p className="text-terminal-muted">Our Terminal Engine analyzes movements, identity, and compliance in milliseconds.</p>
               </div>
               <div className="space-y-4">
                 <div className="text-4xl font-black text-terminal-neon/20">03</div>
                 <h5 className="text-xl font-bold">Orchestrate</h5>
                 <p className="text-terminal-muted">Automated workflows direct assets, notify drivers, and update your TMS/WMS.</p>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-24 bg-terminal-deep">
        <div className="container mx-auto px-6">
           <h2 className="text-terminal-neon font-bold uppercase tracking-widest text-sm text-center mb-6">Industries Served</h2>
           <h3 className="text-4xl md:text-5xl font-bold font-heading text-center mb-16">Built for the Global Supply Chain.</h3>
           
           <div className="grid md:grid-cols-3 gap-8">
             {[
               { title: 'Distribution Centers', img: 'https://picsum.photos/600/400?random=20', desc: 'Accelerate throughput in high-velocity sorting and fulfillment environments.' },
               { title: 'Manufacturing', img: 'https://picsum.photos/600/400?random=21', desc: 'Sync yard logistics with just-in-time production schedules seamlessly.' },
               { title: '3PL & Port Operators', img: 'https://picsum.photos/600/400?random=22', desc: 'Unified visibility across complex, multi-tenant container and trailer yards.' }
             ].map((industry, i) => (
               <div key={i} className="group relative overflow-hidden rounded-[32px] aspect-[4/5] flex flex-col justify-end p-8">
                 <img src={industry.img} alt={industry.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                 <div className="absolute inset-0 bg-gradient-to-t from-terminal-deep via-terminal-deep/40 to-transparent"></div>
                 <div className="relative z-10 space-y-3">
                   <h4 className="text-2xl font-bold">{industry.title}</h4>
                   <p className="text-sm text-terminal-muted">{industry.desc}</p>
                   <button className="text-terminal-neon font-bold text-sm flex items-center gap-2 pt-2">
                     Learn More <ArrowRight className="w-4 h-4" />
                   </button>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-terminal-neon font-bold uppercase tracking-widest text-sm">Our Leadership</h2>
              <h3 className="text-4xl md:text-5xl font-bold font-heading leading-tight">The Visionaries Reinventing Logistics.</h3>
            </div>
            <p className="text-terminal-muted max-w-sm mb-2">Decades of experience in enterprise SaaS, supply chain orchestration, and deep learning AI.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {TEAM.map((member, i) => (
              <div key={i} className="group">
                <div className="relative mb-6 rounded-2xl overflow-hidden aspect-square border border-terminal-muted/10">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                  <div className="absolute inset-0 bg-terminal-neon/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute bottom-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
                    <a href="#" className="w-10 h-10 rounded-full bg-terminal-neon flex items-center justify-center shadow-lg">
                      <Linkedin className="w-5 h-5 text-terminal-deep" />
                    </a>
                  </div>
                </div>
                <h4 className="text-xl font-bold">{member.name}</h4>
                <p className="text-terminal-neon font-medium text-sm mb-3">{member.role}</p>
                <p className="text-sm text-terminal-muted leading-relaxed line-clamp-2">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-terminal-charcoal/30">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-center text-4xl font-bold font-heading mb-16">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <div key={i} className="glass rounded-2xl border border-terminal-muted/10 overflow-hidden">
                <button 
                  className="w-full p-6 text-left flex justify-between items-center hover:bg-white/5 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-bold text-lg pr-8">{faq.question}</span>
                  <ChevronDown className={`w-6 h-6 text-terminal-muted transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <div className={`transition-all duration-300 overflow-hidden ${openFaq === i ? 'max-h-96' : 'max-h-0'}`}>
                  <div className="p-6 pt-0 text-terminal-muted leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-terminal-accent/10 blur-[150px] rounded-full -z-10"></div>
        <div className="container mx-auto px-6">
          <div className="glass rounded-[48px] border border-terminal-muted/20 p-8 md:p-16 grid lg:grid-cols-2 gap-16">
            <div className="space-y-12">
              <div className="space-y-6">
                <h3 className="text-4xl md:text-5xl font-bold font-heading leading-tight tracking-tight">Ready to Reinvent Your Yard?</h3>
                <p className="text-lg text-terminal-muted">Contact us to schedule a customized ROI consultation or schedule a 'Proof Day' at one of our flagship automated sites.</p>
              </div>

              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-xl bg-terminal-neon/10 flex items-center justify-center shrink-0">
                    <Mail className="text-terminal-neon" />
                  </div>
                  <div>
                    <h5 className="font-bold mb-1">Email Our Solutions Team</h5>
                    <p className="text-terminal-muted">info@terminal-industries.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-xl bg-terminal-neon/10 flex items-center justify-center shrink-0">
                    <MapPin className="text-terminal-neon" />
                  </div>
                  <div>
                    <h5 className="font-bold mb-1">HQ / Innovation Lab</h5>
                    <p className="text-terminal-muted">San Francisco, CA & Austin, TX</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 flex gap-6">
                 <a href="#" className="p-4 rounded-xl bg-terminal-charcoal border border-terminal-muted/10 hover:border-terminal-neon/50 transition-colors">
                   <Linkedin className="w-6 h-6 text-terminal-neon" />
                 </a>
                 <a href="#" className="p-4 rounded-xl bg-terminal-charcoal border border-terminal-muted/10 hover:border-terminal-neon/50 transition-colors">
                   <Globe className="w-6 h-6 text-terminal-neon" />
                 </a>
              </div>
            </div>

            <div className="bg-terminal-deep/50 rounded-3xl p-8 border border-terminal-muted/10">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-terminal-muted uppercase tracking-wider">First Name</label>
                    <input type="text" className="w-full bg-terminal-charcoal border border-terminal-muted/20 rounded-xl px-4 py-3 focus:outline-none focus:border-terminal-neon transition-colors" placeholder="Darin" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-terminal-muted uppercase tracking-wider">Last Name</label>
                    <input type="text" className="w-full bg-terminal-charcoal border border-terminal-muted/20 rounded-xl px-4 py-3 focus:outline-none focus:border-terminal-neon transition-colors" placeholder="Brannan" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-terminal-muted uppercase tracking-wider">Work Email</label>
                  <input type="email" className="w-full bg-terminal-charcoal border border-terminal-muted/20 rounded-xl px-4 py-3 focus:outline-none focus:border-terminal-neon transition-colors" placeholder="darin@logistics.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-terminal-muted uppercase tracking-wider">Inquiry Type</label>
                  <select className="w-full bg-terminal-charcoal border border-terminal-muted/20 rounded-xl px-4 py-3 focus:outline-none focus:border-terminal-neon transition-colors appearance-none">
                    <option>Product Demo</option>
                    <option>ROI Consultation</option>
                    <option>Proof Day Request</option>
                    <option>Partnership Inquiry</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-terminal-muted uppercase tracking-wider">Message (Optional)</label>
                  <textarea className="w-full bg-terminal-charcoal border border-terminal-muted/20 rounded-xl px-4 py-3 focus:outline-none focus:border-terminal-neon transition-colors h-32" placeholder="Tell us about your yard operations..."></textarea>
                </div>
                <button className="w-full py-4 bg-terminal-neon text-terminal-deep font-bold rounded-xl hover:opacity-90 transition-opacity">
                  Get Started
                </button>
                <p className="text-[10px] text-center text-terminal-muted">By submitting, you agree to our Terms of Service and Privacy Policy.</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-terminal-deep pt-24 pb-12 border-t border-terminal-muted/5">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2 space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-terminal-neon rounded-lg flex items-center justify-center font-black text-terminal-deep">T</div>
                <span className="text-2xl font-bold tracking-tighter text-terminal-silver uppercase font-heading">Terminal</span>
              </div>
              <p className="text-terminal-muted max-w-sm leading-relaxed">
                Terminal Industries is an AI-native technology company building the operating systems for the global supply chain. We transform manual yards into intelligent, autonomous hubs.
              </p>
            </div>
            <div>
              <h5 className="font-bold text-terminal-silver mb-6 uppercase text-xs tracking-widest">Platform</h5>
              <ul className="space-y-4 text-terminal-muted text-sm">
                <li><a href="#product" className="hover:text-terminal-neon transition-colors">Terminal YOS™</a></li>
                <li><a href="#features" className="hover:text-terminal-neon transition-colors">Computer Vision</a></li>
                <li><a href="#" className="hover:text-terminal-neon transition-colors">TMS/WMS Integration</a></li>
                <li><a href="#" className="hover:text-terminal-neon transition-colors">API Docs</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-terminal-silver mb-6 uppercase text-xs tracking-widest">Company</h5>
              <ul className="space-y-4 text-terminal-muted text-sm">
                <li><a href="#about" className="hover:text-terminal-neon transition-colors">Our Mission</a></li>
                <li><a href="#team" className="hover:text-terminal-neon transition-colors">Leadership</a></li>
                <li><a href="#" className="hover:text-terminal-neon transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-terminal-neon transition-colors">Newsroom</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-terminal-muted/10">
            <div className="flex flex-wrap justify-center gap-8 text-xs font-bold text-terminal-muted uppercase tracking-widest">
              <a href="#" className="hover:text-terminal-silver">Terms of Service</a>
              <a href="#" className="hover:text-terminal-silver">Security Policy</a>
              <a href="#" className="hover:text-terminal-silver">Privacy Policy</a>
              <a href="#" className="hover:text-terminal-silver">SOC2 Compliance</a>
            </div>
            <div className="text-terminal-muted text-xs">
              © 2024 Terminal Industries Inc. All rights reserved.
            </div>
          </div>
          
          <div className="mt-12 flex justify-center">
            <div className="px-4 py-2 rounded-full border border-terminal-muted/10 flex items-center gap-3 text-[10px] font-bold text-terminal-muted uppercase tracking-[0.2em]">
              <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
              Secure Enterprise Cloud Infrastructure
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
