'use client'

import { Monitor, Network, Wrench, ScanSearch } from 'lucide-react'

export function Awards() {
  const awards = [
    { title: 'Computer Setup', icon: Monitor, delay: '0s' },
    { title: 'Network Installation', icon: Network, delay: '0.5s' },
    { title: 'Repairs', icon: Wrench, delay: '1s' },
    { title: 'AI Workflow Audit', icon: ScanSearch, delay: '1.5s' }
  ]

  return (
    <section className="relative py-20 bg-background overflow-hidden">
      
      {/* Elegant Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
      


      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-3 h-3 bg-accent-purple rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-muted-foreground">
              Confirmed Launch Services
            </span>
            <div className="w-3 h-3 bg-accent-blue rounded-full animate-pulse" />
          </div>
          
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6 text-foreground">
            Available Now
          </h2>
          
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Start with these four confirmed services. Scope, fees, and timing are agreed for each request.
          </p>
        </div>

        {/* Awards Display */}
        <div className="relative max-w-7xl mx-auto">
          
          {/* Confirmed services grid */}
          <div className="relative grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12 xl:grid-cols-4">
            {awards.map((award, index) => (
              <div
                key={index}
                className="group relative flex flex-col items-center text-center"
                style={{ animationDelay: award.delay }}
              >
                
                {/* Award Pedestal */}
                <div className="relative mb-6">
                  
                  {/* Floating Award Display */}
                  <div className={`relative p-6 rounded-2xl border shadow-md transition-all duration-500 hover:scale-105 ${
                    'bg-background border-border'
                  }`}
                       style={{ 
                         boxShadow: '0 8px 24px rgba(0,0,0,0.08)'
                       }}>
                    
                    {/* Award Image */}
                    <award.icon className="w-24 h-24 mx-auto text-foreground mb-6" strokeWidth={1} />
                    <h3 className="text-xl font-bold text-foreground">{award.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2">Available now</p>
                    <a href="#contact" className="inline-block mt-4 text-foreground underline underline-offset-4">Ask about this service</a>
                    

                  </div>
                  
                  {/* Floating Animation */}
                  <div className="float-gentle absolute inset-0 pointer-events-none" />
                </div>

              </div>
            ))}
          </div>

        </div>


      </div>
      
    </section>
  )
}
