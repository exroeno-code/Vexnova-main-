import { MessageCircle, ArrowUpRight } from 'lucide-react'

export function Contact() {
  return (
    <section id="contact" className="relative py-32 bg-card/30">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-3 h-3 bg-accent-emerald rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-muted-foreground">
              Let's Discuss Your Needs
            </span>
            <div className="w-3 h-3 bg-accent-blue rounded-full animate-pulse" />
          </div>
          
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-8">
            <span className="block mb-2">Request a Service</span>
          </h2>
          
          <p className="text-2xl lg:text-3xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Choose a service, describe what you need, and discuss scope and next steps with VEXNOVA LABS.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-background clean-border rounded-3xl overflow-hidden elevated-shadow">
            <div className="bg-card/50 px-8 py-6 border-b border-border">
              <div className="flex items-center gap-4">
                <MessageCircle className="w-8 h-8 text-accent-emerald shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="text-xl font-black text-foreground mb-1">Enquire on WhatsApp</h3>
                  <p className="text-muted-foreground">Contact VEXNOVA LABS directly on 0798303978.</p>
                </div>
              </div>
            </div>
            <div className="p-8 space-y-6">
              <p className="text-muted-foreground leading-relaxed">Tell us your name, the service you’re interested in, and what you need help with. We’ll discuss scope and next steps in the conversation.</p>
              <a href="https://wa.me/254798303978?text=Hello%20VEXNOVA%20LABS%2C%20I%27d%20like%20to%20enquire%20about%20a%20service." target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 w-full py-4 px-5 rounded-xl bg-foreground text-background font-black text-lg hover:opacity-90 transition-opacity">
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                Chat on WhatsApp
                <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </a>
              <p className="text-sm text-muted-foreground text-center">Opens WhatsApp in a new tab. Review and send your message there — no account is needed to enquire.</p>
            </div>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="text-center mt-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-background clean-border rounded-2xl p-6 subtle-shadow">
              <div className="w-12 h-12 bg-accent-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-6 h-6 bg-accent-blue rounded-full" />
              </div>
              <h4 className="font-black text-foreground mb-2">Project Discussion</h4>
              <p className="text-muted-foreground text-sm">
                Choose a service and describe your current needs
              </p>
            </div>
            
            <div className="bg-background clean-border rounded-2xl p-6 subtle-shadow">
              <div className="w-12 h-12 bg-accent-emerald/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-6 h-6 bg-accent-emerald rounded-full" />
              </div>
              <h4 className="font-black text-foreground mb-2">Custom Strategy</h4>
              <p className="text-muted-foreground text-sm">
                Discuss requirements before agreeing the work
              </p>
            </div>
            
            <div className="bg-background clean-border rounded-2xl p-6 subtle-shadow">
              <div className="w-12 h-12 bg-accent-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-6 h-6 bg-accent-purple rounded-full" />
              </div>
              <h4 className="font-black text-foreground mb-2">Next Steps</h4>
              <p className="text-muted-foreground text-sm">
                Confirm scope, fees, and timing in an agreed proposal
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}