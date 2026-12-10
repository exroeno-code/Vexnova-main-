'use client'


export function Team() {
  const productConcepts = [
    {
      name: "AI Assistant",
      crime: "PRODUCT CONCEPT",
      bounty: "Concept / exploring",
      description: "Explore an AI assistant concept. This is not a usable product.",
      rotation: 'rotate-3',
    },
    {
      name: "VR/AR Training & Testing",
      crime: "PRODUCT CONCEPT",
      bounty: "Concept / exploring",
      description: "Explore immersive training, testing, and analytics concepts.",
      rotation: 'rotate-2',
    },
    {
      name: "AI Product & Sales Testing",
      crime: "PRODUCT CONCEPT",
      bounty: "Concept / exploring",
      description: "Explore AI-powered testing concepts; scope and readiness are unconfirmed.",
      rotation: 'rotate-2',
    },
    {
      name: "Trading Platform / Broker",
      crime: "PRODUCT CONCEPT",
      bounty: "Concept / exploring",
      description: "Feasibility concept only, subject to legal and regulatory review.",
      rotation: '-rotate-2',
    },
    {
      name: "Hotel & Hospital AI",
      crime: "PRODUCT CONCEPT",
      bounty: "Concept / exploring",
      description: "Explore hotel-camera and hospital AI concepts, subject to privacy and technical review.",
      rotation: 'rotate-1',
    },
    {
      name: "Phone Tracking & OS",
      crime: "PRODUCT CONCEPT",
      bounty: "Concept / exploring",
      description: "Anti-theft phone tracking and a simple phone operating system are exploratory ideas.",
      rotation: '-rotate-1',
    },
    {
      name: "Online Shop",
      crime: "PRODUCT CONCEPT",
      bounty: "Concept / exploring",
      description: "An online shop is a future concept, not an operational VEXNOVA LABS store.",
      rotation: 'rotate-3',
    }
  ]

  const ProductPreview = ({ name }: { name: string }) => {
    const preview = name === 'AI Assistant'
      ? { label: 'AI', title: 'Ask VEXNOVA', accent: 'from-violet-500 to-fuchsia-500', lines: ['How can we help?', 'Plan a smarter workflow'] }
      : name.startsWith('VR/AR')
        ? { label: 'XR', title: 'Training Lab', accent: 'from-cyan-400 to-blue-600', lines: ['Scenario 04', 'Simulation ready'] }
        : name.startsWith('AI Product')
          ? { label: 'TEST', title: 'Product Pulse', accent: 'from-amber-400 to-orange-600', lines: ['Audience response', '72% positive'] }
          : name.startsWith('Trading')
            ? { label: 'FIN', title: 'Market Desk', accent: 'from-emerald-400 to-teal-600', lines: ['Risk review', 'Concept only'] }
            : name.startsWith('Hotel')
              ? { label: 'OPS', title: 'Smart Operations', accent: 'from-rose-400 to-red-600', lines: ['Live overview', 'Privacy first'] }
              : name.startsWith('Phone')
                ? { label: 'OS', title: 'Secure Device', accent: 'from-slate-400 to-slate-700', lines: ['Protection status', 'Device protected'] }
                : { label: 'SHOP', title: 'VEXNOVA Market', accent: 'from-pink-400 to-purple-600', lines: ['Digital storefront', 'Concept preview'] }

    return (
      <div className={`relative mb-4 mx-auto w-32 h-32 overflow-hidden rounded-sm border-2 border-black bg-gradient-to-br ${preview.accent} p-2 text-left shadow-inner`} aria-label={`${preview.title} product preview`}>
        <div className="flex items-center justify-between text-[8px] font-bold uppercase tracking-wider text-white/80">
          <span>{preview.label}</span>
          <span className="h-2 w-2 rounded-full bg-white/80" />
        </div>
        <div className="mt-3 rounded-md bg-black/75 p-2 text-white backdrop-blur-sm">
          <div className="text-[10px] font-black leading-tight">{preview.title}</div>
          <div className="mt-2 space-y-1 text-[7px] text-white/75">
            {preview.lines.map((line) => <div key={line} className="rounded bg-white/10 px-1.5 py-1">{line}</div>)}
          </div>
        </div>
        <div className="absolute bottom-2 left-2 h-1 w-10 rounded-full bg-white/70" />
        <div className="absolute bottom-2 right-2 h-1 w-5 rounded-full bg-white/40" />
      </div>
    )
  }

  return (
    <div className="relative py-32 bg-background w-full" style={{ 
      overflow: 'visible', 
      height: 'auto', 
      minHeight: '0', 
      maxHeight: 'none' 
    }}>
      <div className="container mx-auto px-6 sm:px-8 lg:px-12" style={{ 
        overflow: 'visible', 
        height: 'auto', 
        minHeight: '0', 
        maxHeight: 'none' 
      }}>
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-3 h-3 bg-accent-emerald rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-muted-foreground">
              Explore Product Concepts
            </span>
            <div className="w-3 h-3 bg-accent-blue rounded-full animate-pulse" />
          </div>
          
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-8 text-foreground">
            <span className="block mb-2">Products we are</span>
            <span className="block text-foreground">EXPLORING</span>
          </h2>
          
          <p className="text-2xl lg:text-3xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Early-stage product concepts and possible solutions we may develop. These are not live products yet; the illustrated characters are template artwork.
          </p>
        </div>

        {/* Framed Wanted Board */}
        <div className="max-w-7xl mx-auto" style={{ 
          overflow: 'visible', 
          height: 'auto', 
          minHeight: '0', 
          maxHeight: 'none' 
        }}>
          <div className="relative" style={{ 
            overflow: 'visible', 
            height: 'auto', 
            minHeight: '0', 
            maxHeight: 'none' 
          }}>
            
            {/* Black Frame */}
            <div className="bg-gradient-to-br from-black via-gray-900 to-black p-8 rounded-2xl shadow-2xl relative border border-gray-800/50" style={{ 
              overflow: 'visible', 
              height: 'auto', 
              minHeight: '0', 
              maxHeight: 'none' 
            }}>
              
              {/* Black frame texture */}
              <div className="absolute inset-0 opacity-15"
                   style={{
                     backgroundImage: `
                       linear-gradient(135deg, rgba(55, 65, 81, 0.1) 0%, transparent 50%, rgba(0, 0, 0, 0.2) 100%),
                       radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.03) 0%, transparent 50%),
                       radial-gradient(circle at 75% 75%, rgba(0, 0, 0, 0.15) 0%, transparent 50%)
                     `,
                     backgroundSize: '60px 60px, 100px 100px, 80px 80px'
                   }} />
              
              {/* Modern Board Background */}
              <div className="bg-gradient-to-br from-slate-100 via-gray-50 to-slate-200 rounded-xl p-8 relative border border-slate-300/50" style={{ 
                overflow: 'visible', 
                height: 'auto', 
                minHeight: '0', 
                maxHeight: 'none' 
              }}>
                
                {/* Modern subtle texture */}
                <div className="absolute inset-0 opacity-30"
                     style={{
                       backgroundImage: `
                         radial-gradient(circle at 30% 30%, rgba(71, 85, 105, 0.03) 1px, transparent 1px),
                         radial-gradient(circle at 70% 70%, rgba(148, 163, 184, 0.02) 1px, transparent 1px),
                         linear-gradient(135deg, rgba(226, 232, 240, 0.1) 0%, transparent 50%, rgba(241, 245, 249, 0.1) 100%)
                       `,
                       backgroundSize: '30px 30px, 45px 45px, 100% 100%'
                     }} />

                {/* Wanted Posters Grid */}
                <div className="relative z-10" style={{ 
                  overflow: 'visible', 
                  height: 'auto', 
                  minHeight: '0', 
                  maxHeight: 'none' 
                }}>
                  {/* First row - 4 posters */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mb-8" style={{ 
                    overflow: 'visible', 
                    height: 'auto', 
                    minHeight: '0', 
                    maxHeight: 'none' 
                  }}>
                    {productConcepts.slice(0, 4).map((criminal, index) => (
                      <div
                        key={criminal.name}
                        className={`group transform ${criminal.rotation} hover:rotate-0 transition-all duration-500 hover:scale-105 hover:z-20`}
                        style={{
                          filter: 'drop-shadow(4px 4px 8px rgba(0,0,0,0.3))',
                          overflow: 'visible',
                          height: 'auto',
                          minHeight: '0',
                          maxHeight: 'none'
                        }}
                      >
                        
                        {/* Black Framed Wanted Poster */}
                        <div className="bg-gradient-to-b from-white to-gray-50 border-4 border-black relative shadow-lg" style={{ 
                          overflow: 'visible', 
                          height: 'auto', 
                          minHeight: '0', 
                          maxHeight: 'none' 
                        }}>
                          
                          {/* Modern push pins */}
                          <div className="absolute -top-2 left-4 w-4 h-4 bg-gradient-to-br from-red-500 to-red-600 rounded-full shadow-lg border border-red-700" />
                          <div className="absolute -top-2 right-4 w-4 h-4 bg-gradient-to-br from-red-500 to-red-600 rounded-full shadow-lg border border-red-700" />
                          
                          {/* Subtle modern paper effect */}
                          <div className="absolute inset-0 bg-gradient-to-br from-slate-50/30 via-transparent to-gray-100/20" />
                          <div className="absolute top-4 right-4 w-6 h-6 bg-slate-200/40 rounded-full" />
                          <div className="absolute bottom-6 left-4 w-4 h-4 bg-gray-300/30 rounded-full" />

                          <div className="p-6 text-center relative z-10">
                            
                            {/* EXPLORATORY Header */}
                            <div className="mb-4">
                              <h3 className="text-3xl font-black text-black mb-2"
                                  style={{ 
                                    fontFamily: 'serif',
                                    letterSpacing: '0.1em'
                                  }}>
                                EXPLORATORY
                              </h3>
                              <div className="w-full h-0.5 bg-black mb-2" />
                            </div>

                            {/* Product preview */}
                            <ProductPreview name={criminal.name} />

                            {/* Details */}
                            <div className="text-left space-y-2" style={{ fontFamily: 'serif' }}>
                              <div className="font-black text-lg text-black">{criminal.name}</div>
                              <div className="font-bold text-red-600 text-base">{criminal.bounty}</div>
                              <div className="text-sm text-gray-800 leading-relaxed bg-gray-50/50 p-3 border-l-2 border-black">
                                {criminal.description}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Second row - 3 posters centered */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-5xl mx-auto" style={{ 
                    overflow: 'visible', 
                    height: 'auto', 
                    minHeight: '0', 
                    maxHeight: 'none' 
                  }}>
                    {productConcepts.slice(4, 7).map((criminal, index) => (
                      <div
                        key={criminal.name}
                        className={`group transform ${criminal.rotation} hover:rotate-0 transition-all duration-500 hover:scale-105 hover:z-20`}
                        style={{
                          filter: 'drop-shadow(4px 4px 8px rgba(0,0,0,0.3))',
                          overflow: 'visible',
                          height: 'auto',
                          minHeight: '0',
                          maxHeight: 'none'
                        }}
                      >
                        
                        {/* Black Framed Wanted Poster */}
                        <div className="bg-gradient-to-b from-white to-gray-50 border-4 border-black relative shadow-lg" style={{ 
                          overflow: 'visible', 
                          height: 'auto', 
                          minHeight: '0', 
                          maxHeight: 'none' 
                        }}>
                          
                          {/* Modern push pins */}
                          <div className="absolute -top-2 left-4 w-4 h-4 bg-gradient-to-br from-red-500 to-red-600 rounded-full shadow-lg border border-red-700" />
                          <div className="absolute -top-2 right-4 w-4 h-4 bg-gradient-to-br from-red-500 to-red-600 rounded-full shadow-lg border border-red-700" />
                          
                          {/* Subtle modern paper effect */}
                          <div className="absolute inset-0 bg-gradient-to-br from-slate-50/30 via-transparent to-gray-100/20" />
                          <div className="absolute top-4 right-4 w-6 h-6 bg-slate-200/40 rounded-full" />
                          <div className="absolute bottom-6 left-4 w-4 h-4 bg-gray-300/30 rounded-full" />

                          <div className="p-6 text-center relative z-10">
                            
                            {/* EXPLORATORY Header */}
                            <div className="mb-4">
                              <h3 className="text-3xl font-black text-black mb-2"
                                  style={{ 
                                    fontFamily: 'serif',
                                    letterSpacing: '0.1em'
                                  }}>
                                EXPLORATORY
                              </h3>
                              <div className="w-full h-0.5 bg-black mb-2" />
                            </div>

                            {/* Product preview */}
                            <ProductPreview name={criminal.name} />

                            {/* Details */}
                            <div className="text-left space-y-2" style={{ fontFamily: 'serif' }}>
                              <div className="font-black text-lg text-black">{criminal.name}</div>
                              <div className="font-bold text-red-600 text-base">{criminal.bounty}</div>
                              <div className="text-sm text-gray-800 leading-relaxed bg-gray-50/50 p-3 border-l-2 border-black">
                                {criminal.description}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Black frame shadow */}
            <div className="absolute -inset-4 bg-black/30 rounded-2xl -z-10 blur-xl" />
          </div>
        </div>

      </div>
    </div>
  )
}