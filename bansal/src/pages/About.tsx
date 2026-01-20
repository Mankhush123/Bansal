import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { ArrowRight, Target, Eye, Users, Award, CheckCircle, Leaf, Factory } from "lucide-react";
import factory from "@/assets/factory.jpg";
import sustainability from "@/assets/sustainability.jpg";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const values = [
  {
    icon: Leaf,
    title: "Sustainability",
    description: "We are committed to environmental responsibility in every aspect of our operations."
  },
  {
    icon: Award,
    title: "Quality Excellence",
    description: "We maintain the highest standards in manufacturing and product quality."
  },
  {
    icon: Users,
    title: "Customer Focus",
    description: "Your satisfaction is our priority. We build lasting relationships with our clients."
  },
  {
    icon: Factory,
    title: "Innovation",
    description: "We continuously improve our processes and products through innovation."
  }
];

const timeline = [
  { year: "2014", title: "Company Founded", description: "BEGE was established with a vision to provide sustainable energy solutions." },
  { year: "2016", title: "Production Expansion", description: "Expanded manufacturing capacity to 2000 tons per month." },
  { year: "2019", title: "ISO Certification", description: "Achieved ISO 9001:2015 certification for quality management." },
  { year: "2022", title: "Market Leader", description: "Became one of the leading biomass pellet manufacturers in North India." },
  { year: "2024", title: "New Facility", description: "Opened our new state-of-the-art manufacturing facility." }
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-forest-dark text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--forest-light)/0.3),transparent_70%)]" />
        </div>
        <div className="container relative z-10">
          <motion.div
            initial="initial"
            animate="animate"
            variants={fadeInUp}
            className="max-w-3xl"
          >
            <span className="text-cream font-medium mb-4 block">About Us</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              Powering a Sustainable Future
            </h1>
            <p className="text-lg md:text-xl text-cream/90 leading-relaxed">
              Bansal Eco Energy (BEGE) is a pioneer in manufacturing premium quality pine wood pellets, 
              committed to providing clean and sustainable energy solutions for a greener tomorrow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-medium mb-4 block">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                From Vision to Reality
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Founded in 2014, Bansal Eco Energy started with a simple vision: to provide 
                industries with a cleaner, more sustainable alternative to traditional fossil fuels. 
                What began as a small operation has grown into one of the leading biomass pellet 
                manufacturers in the region.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Today, BEGE operates a state-of-the-art manufacturing facility with a production 
                capacity of over 5000 tons per month. Our pellets are trusted by hundreds of 
                industrial clients across India for their consistent quality and performance.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We source our raw materials from sustainable pine plantations and use advanced 
                technology to produce pellets that meet international quality standards. Our 
                commitment to quality and sustainability has made us a preferred choice for 
                businesses looking to reduce their carbon footprint.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={factory}
                alt="BEGE Manufacturing Facility"
                className="rounded-2xl shadow-lg w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-cream">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 shadow-sm border border-border"
            >
              <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the leading provider of sustainable biomass fuel solutions, delivering 
                high-quality wood pellets that help industries reduce their environmental impact 
                while meeting their energy needs efficiently and cost-effectively.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-2xl p-8 shadow-sm border border-border"
            >
              <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To create a world where clean, renewable energy is accessible to all. We envision 
                a future where businesses can thrive while being environmentally responsible, and 
                we aim to be at the forefront of this transformation.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium mb-4 block">Our Values</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              What Drives Us
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our core values guide every decision we make and every product we deliver
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-accent/50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium mb-4 block">Our Journey</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Milestones & Achievements
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                    {item.year}
                  </div>
                  {index !== timeline.length - 1 && (
                    <div className="w-0.5 h-full bg-border mt-2" />
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <h3 className="text-lg font-display font-semibold text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src={sustainability}
                alt="Sustainability Commitment"
                className="rounded-2xl shadow-lg w-full"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-medium mb-4 block">Why Choose BEGE</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Your Trusted Partner in Sustainable Energy
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                When you choose BEGE, you're not just buying wood pellets – you're partnering with 
                a company that's committed to quality, sustainability, and customer success.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Industry-leading quality standards",
                  "Reliable supply and timely delivery",
                  "Competitive pricing with volume discounts",
                  "Technical support and consultation",
                  "Sustainable and eco-friendly products"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-foreground">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-forest-dark text-primary-foreground">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Ready to Partner with Us?
            </h2>
            <p className="text-cream/80 mb-8 max-w-2xl mx-auto">
              Contact us today to learn more about our products and services
            </p>
            <Button size="lg" variant="hero" asChild>
              <Link to="/contact">
                Contact Us
                <ArrowRight size={18} />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
