import React, { useState } from 'react';
import { 
  ArrowRight, 
  CheckCircle, 
  RefreshCw, 
  FileText, 
  DollarSign, 
  ShieldCheck, 
  Menu, 
  X, 
  PieChart, 
  TrendingUp, 
  Activity 
} from 'lucide-react';

const LandingPage = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#111827] font-sans selection:bg-[#4F46E5] selection:text-white">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#4F46E5] rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight">LedgerSync</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-[#4F46E5] transition-colors font-medium">Features</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-[#4F46E5] transition-colors font-medium">How it Works</a>
              <a href="#pricing" className="text-gray-600 hover:text-[#4F46E5] transition-colors font-medium">Pricing</a>
              <button className="bg-[#4F46E5] text-white px-5 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/20">
                Get Started
              </button>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-600">
                {isMobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-4 space-y-2 shadow-lg">
            <a href="#features" className="block py-2 text-gray-600 font-medium">Features</a>
            <a href="#how-it-works" className="block py-2 text-gray-600 font-medium">How it Works</a>
            <a href="#pricing" className="block py-2 text-gray-600 font-medium">Pricing</a>
            <button className="w-full mt-2 bg-[#4F46E5] text-white px-5 py-3 rounded-lg font-medium">
              Get Started
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-[#4F46E5] text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4F46E5]"></span>
              </span>
              Now integrating with Xero & QuickBooks
            </div>
            <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6 text-gray-900">
              Stop wasting hours reconciling <span className="text-[#4F46E5]">crypto payments</span>.
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Instantly convert crypto revenue to fiat, match it to invoices, and deliver clean, accountant-approved P&L reports directly to your accounting software.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center gap-2 bg-[#4F46E5] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-500/20">
                Start Automating <ArrowRight className="w-5 h-5" />
              </button>
              <button className="flex items-center justify-center gap-2 bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all">
                View Demo
              </button>
            </div>
            <p className="mt-6 text-sm text-gray-500 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#10B981]" /> SOC2 Compliant & Accountant Approved
            </p>
          </div>

          {/* Dashboard Mockup - High Density Table */}
          <div className="relative">
            {/* Abstract Background Decoration */}
            <div className="absolute -top-10 -right-10 w-72 h-72 bg-[#4F46E5] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-[#10B981] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>

            <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
              {/* Fake Window Header */}
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="h-4 w-px bg-gray-300 mx-2"></div>
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Transactions</span>
                </div>
                <div className="text-xs font-medium text-[#4F46E5]">Live Sync Active</div>
              </div>

              {/* Table Data */}
              <div className="p-0">
                <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-gray-50/50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <div className="col-span-3">Date / Hash</div>
                  <div className="col-span-3">In (Crypto)</div>
                  <div className="col-span-2">Out (Fiat)</div>
                  <div className="col-span-2">Invoice</div>
                  <div className="col-span-2 text-right">Status</div>
                </div>

                {/* Rows */}
                {[
                  { date: 'Oct 24, 2023', hash: '0x8f...2a9', crypto: '2.45 ETH', fiat: '$4,250.00', invoice: '#INV-2049', status: 'Synced' },
                  { date: 'Oct 24, 2023', hash: '0x3a...b91', crypto: '5,000 USDC', fiat: '$5,000.00', invoice: '#INV-2050', status: 'Synced' },
                  { date: 'Oct 23, 2023', hash: '0x1c...f44', crypto: '1.20 ETH', fiat: '$2,100.50', invoice: '#INV-2048', status: 'Processing' },
                  { date: 'Oct 23, 2023', hash: '0x9d...882', crypto: '12,500 USDC', fiat: '$12,500.00', invoice: '#INV-2047', status: 'Synced' },
                ].map((row, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-gray-50 hover:bg-gray-50 transition-colors items-center">
                    <div className="col-span-3">
                      <div className="text-sm font-medium text-gray-900">{row.date}</div>
                      <div className="text-xs text-gray-400 font-mono">{row.hash}</div>
                    </div>
                    <div className="col-span-3">
                      <div className="text-sm font-medium text-gray-900">{row.crypto}</div>
                    </div>
                    <div className="col-span-2">
                      <div className="text-sm font-medium text-gray-900">{row.fiat}</div>
                    </div>
                    <div className="col-span-2">
                      <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        {row.invoice}
                      </div>
                    </div>
                    <div className="col-span-2 text-right">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        row.status === 'Synced' 
                          ? 'bg-emerald-50 text-[#10B981]' 
                          : 'bg-amber-50 text-amber-600'
                      }`}>
                        {row.status === 'Synced' && <CheckCircle className="w-3 h-3" />}
                        {row.status}
                      </span>
                    </div>
                  </div>
                ))}
                
                {/* Total Row */}
                <div className="px-6 py-4 bg-gray-50 flex justify-between items-center">
                   <div className="text-sm text-gray-500">Last synced: Just now</div>
                   <div className="text-sm font-bold text-gray-900">Total Reconciled: $23,850.50</div>
                </div>
              </div>
            </div>
            
            {/* Floating Widget */}
            <div className="absolute -right-4 top-20 bg-white p-4 rounded-xl shadow-xl border border-gray-100 w-48 animate-float">
               <div className="flex items-center gap-3 mb-2">
                 <div className="p-2 bg-indigo-100 rounded-lg">
                   <TrendingUp className="w-5 h-5 text-[#4F46E5]" />
                 </div>
                 <div>
                   <div className="text-xs text-gray-500">Revenue (Fiat)</div>
                   <div className="text-sm font-bold text-gray-900">$124,500</div>
                 </div>
               </div>
               <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                 <div className="h-full bg-[#4F46E5] w-[75%]"></div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-10 border-y border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8">Trusted by forward-thinking agencies</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {['TechFlow', 'CryptoScale', 'BlockAgency', 'Web3 Studios', 'ChainReac'].map((brand, i) => (
              <div key={i} className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <div className="w-6 h-6 bg-gray-800 rounded-full"></div> {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-24 bg-[#F9FAFB]" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[#4F46E5] font-semibold tracking-wide uppercase text-sm mb-3">Features</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Complete financial clarity for crypto revenue</h3>
            <p className="text-lg text-gray-600">Eliminate the spreadsheet chaos. We handle the volatility and matching so you can focus on billable work.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <RefreshCw className="w-6 h-6 text-white" />,
                title: "Instant Fiat Conversion",
                desc: "We detect incoming crypto payments and calculate the exact fiat value at the moment of transaction, locking in your revenue figures."
              },
              {
                icon: <FileText className="w-6 h-6 text-white" />,
                title: "Automated Invoice Matching",
                desc: "Our engine intelligently matches wallet deposits to your open invoices based on amount, sender, and time windows."
              },
              {
                icon: <PieChart className="w-6 h-6 text-white" />,
                title: "P&L Visualization",
                desc: "Real-time dashboard showing your true revenue in your base currency, accounting for gas fees and exchange rate slippage."
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                <div className="w-12 h-12 bg-[#4F46E5] rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/30">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-[#111827] rounded-3xl p-8 md:p-16 text-center shadow-2xl overflow-hidden relative">
            {/* Background Pattern */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10" 
                 style={{backgroundImage: 'radial-gradient(#4F46E5 1px, transparent 1px)', backgroundSize: '30px 30px'}}></div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Seamless Accounting Integration</h3>
            <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
              Push clean, reconciled data directly to the platforms your accountant already loves. No more CSV exports or manual data entry.
            </p>
            
            <div className="flex justify-center items-center gap-8 md:gap-12 flex-wrap">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/10">
                <div className="w-8 h-8 rounded-full bg-[#10B981] flex items-center justify-center font-bold text-white text-xs">QB</div>
                <span className="text-white font-bold text-lg">QuickBooks</span>
              </div>
              <div className="w-px h-12 bg-white/20 hidden md:block"></div>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/10">
                <div className="w-8 h-8 rounded-full bg-[#00B7E2] flex items-center justify-center font-bold text-white text-xs">X</div>
                <span className="text-white font-bold text-lg">Xero</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps / How it works */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="how-it-works">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-gray-900">Compliance on Autopilot</h3>
            
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#4F46E5] text-white flex items-center justify-center font-bold">1</div>
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-1">Connect Wallets</h4>
                <p className="text-gray-600">Read-only access to your ETH, BTC, and USDC addresses.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#4F46E5] text-white flex items-center justify-center font-bold">2</div>
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-1">Auto-Match</h4>
                <p className="text-gray-600">We link blockchain transactions to your issued invoices instantly.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#4F46E5] text-white flex items-center justify-center font-bold">3</div>
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-1">One-Click Export</h4>
                <p className="text-gray-600">Send formalized journal entries to your accounting ledger.</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-100 p-8 rounded-3xl">
             <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <div>
                     <p className="text-xs text-gray-500 uppercase">Export Destination</p>
                     <p className="font-bold text-gray-900">QuickBooks Online</p>
                  </div>
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-green-600" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                     <span className="text-gray-600">Journal Entry #</span>
                     <span className="font-mono text-gray-900">JE-2023-84</span>
                  </div>
                  <div className="flex justify-between text-sm">
                     <span className="text-gray-600">Credit (Revenue)</span>
                     <span className="font-mono text-gray-900">$12,500.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                     <span className="text-gray-600">Debit (Bank/Asset)</span>
                     <span className="font-mono text-gray-900">$12,500.00</span>
                  </div>
                </div>
                <button className="w-full py-3 bg-[#4F46E5] text-white rounded-lg font-medium mt-2 flex items-center justify-center gap-2">
                  <CheckCircle className="w-4 h-4" /> Confirm & Sync
                </button>
             </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">Ready to fire your spreadsheets?</h2>
          <p className="text-xl text-gray-600 mb-10">Join 500+ agencies saving 20+ hours per month on reconciliation.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <button className="bg-[#4F46E5] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/20">
               Get Started for Free
             </button>
             <button className="bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all">
               Talk to Sales
             </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-[#4F46E5] rounded-md flex items-center justify-center">
                  <Activity className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-lg">LedgerSync</span>
              </div>
              <p className="text-sm text-gray-500">Automated crypto bookkeeping for modern agencies.</p>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-[#4F46E5]">Features</a></li>
                <li><a href="#" className="hover:text-[#4F46E5]">Integrations</a></li>
                <li><a href="#" className="hover:text-[#4F46E5]">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-[#4F46E5]">Documentation</a></li>
                <li><a href="#" className="hover:text-[#4F46E5]">API Reference</a></li>
                <li><a href="#" className="hover:text-[#4F46E5]">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-[#4F46E5]">About</a></li>
                <li><a href="#" className="hover:text-[#4F46E5]">Careers</a></li>
                <li><a href="#" className="hover:text-[#4F46E5]">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">© 2023 LedgerSync Inc. All rights reserved.</p>
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-gray-900">Privacy</a>
              <a href="#" className="hover:text-gray-900">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;