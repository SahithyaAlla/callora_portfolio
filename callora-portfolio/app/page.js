export default function CalloraPortfolio() {
  const services = [
    {
      title: 'Digital Marketing',
      description:
        'Performance-driven marketing strategies designed to increase visibility, engagement, and business growth.',
      points: [
        'Social Media Management',
        'Meta & Google Ads',
        'Branding & Content Strategy',
        'Lead Generation & SEO',
      ],
      color: 'blue',
    },
    {
      title: 'BPO Solutions',
      description:
        'Reliable business support services that help companies streamline operations and improve customer experience.',
      points: [
        'Customer Support',
        'Lead Handling',
        'Virtual Assistance',
        'Operations Management',
      ],
      color: 'orange',
    },
    {
      title: 'Tech Solutions',
      description:
        'Modern technology solutions built to automate workflows, improve systems, and support scalability.',
      points: [
        'Web Development',
        'Business Automation',
        'CRM & Systems Setup',
        'Landing Pages & Tools',
      ],
      color: 'blue',
    },
  ];

  const industries = [
    'Startups',
    'E-Commerce',
    'Healthcare',
    'Real Estate',
    'Local Businesses',
    'Service Brands',
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery',
      desc: 'Understanding your business, goals, audience, and operational challenges.',
    },
    {
      step: '02',
      title: 'Strategy',
      desc: 'Building a custom roadmap tailored to growth, support, and scalability.',
    },
    {
      step: '03',
      title: 'Execution',
      desc: 'Implementing campaigns, systems, and business solutions efficiently.',
    },
    {
      step: '04',
      title: 'Optimization',
      desc: 'Monitoring performance, improving workflows, and maximizing results.',
    },
    {
      step: '05',
      title: 'Scale',
      desc: 'Helping your business grow sustainably with modern support systems.',
    },
  ];

  const testimonials = [
    {
      name: 'Business Client',
      review:
        'CALLORA helped us improve customer handling and build a stronger digital presence for our business.',
    },
    {
      name: 'Startup Founder',
      review:
        'Professional support, modern systems, and smooth communication throughout the entire process.',
    },
    {
      name: 'Agency Partner',
      review:
        'Their team delivered quality work with fast execution and reliable support.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#060B16] text-white overflow-hidden font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#060B16]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black tracking-wide">CALLORA</h1>
            <p className="text-xs text-blue-300 tracking-[4px]">
              BPO SOLUTIONS
            </p>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            <a href="#about" className="hover:text-white transition-all">
              About
            </a>
            <a href="#services" className="hover:text-white transition-all">
              Services
            </a>
            <a href="#process" className="hover:text-white transition-all">
              Process
            </a>
            <a href="#portfolio" className="hover:text-white transition-all">
              Portfolio
            </a>
            <a href="#contact" className="hover:text-white transition-all">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="px-5 py-3 bg-blue-600 hover:bg-blue-500 rounded-2xl font-semibold transition-all inline-block"
          >
            Get Started
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative px-6 md:px-16 py-28 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-orange-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-sm text-blue-300 mb-8">
              MODERN BUSINESS SOLUTIONS
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
              Scale Faster With Smart Digital Systems.
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed mb-10 max-w-2xl">
              CALLORA helps businesses grow through Digital Marketing, BPO
              Services, and Tech Solutions designed for modern operations,
              scalable growth, and long-term success.
            </p>

            <div className="flex flex-wrap gap-5 mb-14">
              <a
                href="https://wa.me/918085890496"
                target="_blank"
                className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl font-semibold transition-all shadow-2xl shadow-blue-500/20 inline-block"
              >
                Contact Us
              </a>
              <a
                href="#services"
                className="px-8 py-4 border border-white/20 rounded-2xl hover:bg-white/10 transition-all inline-block"
              >
                Explore Services
              </a>
            </div>

            <div className="grid grid-cols-3 gap-8">
              <div>
                <h3 className="text-4xl font-black text-blue-400">40+</h3>
                <p className="text-gray-400 mt-2">Remote Workforce</p>
              </div>

              <div>
                <h3 className="text-4xl font-black text-orange-400">24/7</h3>
                <p className="text-gray-400 mt-2">Business Support</p>
              </div>

              <div>
                <h3 className="text-4xl font-black text-blue-400">100%</h3>
                <p className="text-gray-400 mt-2">Client Focused</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />

            <div className="relative bg-white/5 border border-white/10 backdrop-blur-xl rounded-[40px] p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h2 className="text-3xl font-black">CALLORA</h2>
                  <p className="text-gray-400 mt-1">Business Growth Partner</p>
                </div>

                <div className="w-4 h-4 rounded-full bg-green-400 animate-pulse" />
              </div>

              <div className="space-y-6">
                {services.map((service, index) => (
                  <div
                    key={index}
                    className="bg-[#0E1528] border border-white/5 hover:border-blue-500/30 transition-all rounded-3xl p-6"
                  >
                    <h3
                      className={`text-2xl font-bold mb-3 ${
                        service.color === 'blue'
                          ? 'text-blue-400'
                          : 'text-orange-400'
                      }`}
                    >
                      {service.title}
                    </h3>

                    <p className="text-gray-400 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="px-6 md:px-16 py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 uppercase tracking-[4px] mb-10 text-sm">
            Industries We Support
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-gray-300 hover:border-blue-500/30 transition-all"
              >
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 md:px-16 py-28">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <p className="text-blue-400 uppercase tracking-[4px] text-sm mb-5">
              About CALLORA
            </p>

            <h2 className="text-4xl md:text-6xl font-black leading-tight mb-8">
              Built For Modern Business Growth.
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              CALLORA is a modern business solutions company helping brands grow
              faster through smart digital systems, scalable support operations,
              and innovative technology solutions.
            </p>

            <p className="text-gray-400 leading-relaxed mb-10">
              We combine strategy, execution, and technology to help businesses
              improve customer experiences, optimize operations, and create
              long-term growth.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
                <h3 className="text-3xl font-black text-blue-400 mb-3">
                  Smart Systems
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Modern workflows and scalable digital solutions.
                </p>
              </div>

              <div className="bg-white/5 p-6 rounded-3xl border border-white/10 mt-8">
                <h3 className="text-3xl font-black text-orange-400 mb-3">
                  Reliable Support
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Dedicated teams focused on business efficiency and customer
                  care.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600/10 to-orange-500/10 rounded-[40px] border border-white/10 p-10 backdrop-blur-xl">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-3 text-blue-400">
                  Our Mission
                </h3>

                <p className="text-gray-300 leading-relaxed">
                  To help businesses grow smarter with modern systems, digital
                  innovation, and reliable operational support.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-3 text-orange-400">
                  Our Vision
                </h3>

                <p className="text-gray-300 leading-relaxed">
                  To become a trusted global business solutions partner known
                  for quality, innovation, and scalable growth.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-3 text-blue-400">
                  Our Approach
                </h3>

                <p className="text-gray-300 leading-relaxed">
                  Smart people, strong processes, and technology-driven
                  execution focused on delivering measurable business value.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="px-6 md:px-16 py-28 bg-white/[0.02] border-y border-white/10"
      >
        <div className="max-w-7xl mx-auto text-center mb-20">
          <p className="text-blue-400 uppercase tracking-[4px] text-sm mb-5">
            Services
          </p>

          <h2 className="text-4xl md:text-6xl font-black mb-8">
            What We Provide
          </h2>

          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            End-to-end business solutions designed to help companies operate
            efficiently, scale faster, and build stronger digital presence.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#0B1120] border border-white/10 hover:border-blue-500/30 transition-all rounded-[36px] p-8 hover:-translate-y-2"
            >
              <div
                className={`w-16 h-16 rounded-2xl mb-8 flex items-center justify-center text-3xl ${
                  service.color === 'blue'
                    ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                    : 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                }`}
              >
                ✦
              </div>

              <h3 className="text-3xl font-black mb-5">{service.title}</h3>

              <p className="text-gray-400 leading-relaxed mb-8">
                {service.description}
              </p>

              <div className="space-y-4">
                {service.points.map((point, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 text-gray-300"
                  >
                    <div className="w-2 h-2 rounded-full bg-blue-400" />
                    {point}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="px-6 md:px-16 py-28">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-blue-400 uppercase tracking-[4px] text-sm mb-5">
              Our Process
            </p>

            <h2 className="text-4xl md:text-6xl font-black mb-8">
              How We Work
            </h2>

            <p className="text-gray-400 text-lg max-w-3xl mx-auto">
              A streamlined process designed to deliver clarity, execution,
              optimization, and measurable growth.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {process.map((item, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-blue-500/30 transition-all"
              >
                <div className="text-5xl font-black text-blue-400/20 mb-6">
                  {item.step}
                </div>

                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>

                <p className="text-gray-400 leading-relaxed text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section
        id="portfolio"
        className="px-6 md:px-16 py-28 bg-white/[0.02] border-y border-white/10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-blue-400 uppercase tracking-[4px] text-sm mb-5">
              Portfolio Showcase
            </p>

            <h2 className="text-4xl md:text-6xl font-black mb-8">
              Modern Work. Smart Execution.
            </h2>

            <p className="text-gray-400 text-lg max-w-3xl mx-auto">
              Creative digital experiences, scalable systems, and
              business-focused solutions.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[1].map((item) => (
              <div
                key={item}
                className="group overflow-hidden rounded-[36px] border border-white/10 bg-[#0B1120]"
              >
                <div className="h-72 bg-gradient-to-br from-blue-600/20 to-orange-500/10 flex items-center justify-center text-6xl font-black text-white/10">
                  CALLORA
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-black mb-4">
                    Business Growth Project
                  </h3>

                  <p className="text-gray-400 leading-relaxed mb-6">
                    Custom digital solution focused on customer engagement,
                    operational support, and scalable online presence.
                  </p>

                  <a
                    href="https://www.callora.in/"
                    target="_blank"
                    className="text-blue-400 font-semibold group-hover:translate-x-2 transition-all inline-block"
                  >
                    View Project →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 md:px-16 py-28">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-blue-400 uppercase tracking-[4px] text-sm mb-5">
              Testimonials
            </p>

            <h2 className="text-4xl md:text-6xl font-black mb-8">
              What Clients Say
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-[36px] p-8"
              >
                <div className="text-5xl text-blue-400 mb-6">“</div>

                <p className="text-gray-300 leading-relaxed mb-8">
                  {item.review}
                </p>

                <div>
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <p className="text-gray-500 text-sm">CALLORA Client</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="px-6 md:px-16 pb-28">
        <div className="max-w-6xl mx-auto rounded-[48px] border border-white/10 bg-gradient-to-r from-blue-600/20 to-orange-500/10 p-14 text-center backdrop-blur-xl">
          <h2 className="text-4xl md:text-6xl font-black leading-tight mb-8">
            Ready To Grow Your Business?
          </h2>

          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed mb-12">
            Partner with CALLORA to build stronger digital presence, optimize
            business operations, and scale with modern technology solutions.
          </p>

          <div className="flex flex-wrap justify-center gap-5 mb-12">
            <a
              href="https://wa.me/918085890496"
              target="_blank"
              className="px-8 py-4 border border-white/20 rounded-2xl hover:bg-white/10 transition-all inline-block"
            >
              WhatsApp Us
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="bg-white/5 rounded-3xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-3 text-blue-400">Phone</h3>
              <p className="text-gray-300">808590496</p>
            </div>

            <div className="bg-white/5 rounded-3xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-3 text-orange-400">Email</h3>
              <p className="text-gray-300">callora330@gmail.com</p>
            </div>

            <div className="bg-white/5 rounded-3xl border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-3 text-blue-400">Location</h3>
              <p className="text-gray-300">Bhopal, Madhya Pradesh, India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 px-6 md:px-16 text-gray-400 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-6">
          <div>
            <h3 className="text-white text-2xl font-black mb-2">CALLORA</h3>
            <p>Smart People. Strong Process. Better Results.</p>
          </div>

          <div className="flex flex-col md:items-end gap-2">
            <p>© 2026 CALLORA BPO SOLUTIONS</p>
            <p>Bhopal, Madhya Pradesh, India</p>
            <p>callora330@gmail.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
