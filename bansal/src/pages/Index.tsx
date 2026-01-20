import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { ArrowRight, Leaf, Factory, Truck, Award, CheckCircle, Flame, Zap, TreePine } from "lucide-react";
import heroForest from "@/assets/hero-forest.jpg";
import pellets from "@/assets/6mm-pellets.png";
import factory from "@/assets/factory.jpg";
import sustainability from "@/assets/sustainability.jpg";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const features = [
  {
    icon: Leaf,
    title: "100% Eco-Friendly",
    description: "Made from sustainably sourced pine wood with zero additives"
  },
  {
    icon: Flame,
    title: "High Calorific Value",
    description: "4500+ kcal/kg for maximum energy efficiency"
  },
  {
    icon: Zap,
    title: "Low Ash Content",
    description: "Less than 1% ash for cleaner combustion"
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "Certified quality meeting international standards"
  }
];

const stats = [
  { value: "5000+", label: "Tons Monthly Capacity" },
  { value: "500+", label: "Happy Customers" },
  { value: "10+", label: "Years Experience" },
  { value: "98%", label: "Customer Satisfaction" }
];

const applications = [
  { icon: Factory, title: "Industrial Boilers", description: "Power generation and steam production" },
  { icon: TreePine, title: "Residential Heating", description: "Pellet stoves and home heating systems" },
  { icon: Truck, title: "Commercial Use", description: "Hotels, hospitals, and institutions" }
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroForest}
            alt="Pine Forest"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/95 via-forest-dark/80 to-forest-dark/60" />
        </div>

        <div className="container relative z-10 py-20">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
            >
              <Leaf size={16} className="text-cream" />
              <span className="text-cream text-sm font-medium">Sustainable Energy Solutions</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6 leading-tight"
            >
              Premium Pine Wood Pellets for a{" "}
              <span className="text-cream">Greener Tomorrow</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-cream/90 mb-8 max-w-2xl leading-relaxed"
            >
              BEGE delivers high-quality biomass fuel pellets manufactured from 100% natural pine wood. 
              Eco-friendly, efficient, and cost-effective energy for industrial and residential use.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button size="lg" variant="hero" asChild>
                <Link to="/products">
                  Explore Products
                  <ArrowRight size={20} />
                </Link>
              </Button>
              <Button size="lg" variant="hero-outline" asChild>
                <Link to="/contact">Request Quote</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative Element */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-cream">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium mb-4 block">Why Choose BEGE</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Premium Quality Wood Pellets
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our pine wood pellets are manufactured using state-of-the-art technology, 
              ensuring consistent quality and superior performance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-border group"
              >
                <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                  <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-accent/50">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={factory}
                alt="BEGE Manufacturing Facility"
                className="rounded-2xl shadow-lg w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-lg hidden md:block">
                <div className="text-3xl font-display font-bold">10+</div>
                <div className="text-sm text-cream">Years of Excellence</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-medium mb-4 block">About BEGE</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Leading Manufacturer of Sustainable Biomass Fuel
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Bansal Eco Energy (BEGE) is a premier manufacturer of high-quality pine wood pellets, 
                dedicated to providing sustainable and eco-friendly energy solutions. Our state-of-the-art 
                facility produces premium biomass fuel that meets international quality standards.
              </p>
              
              <ul className="space-y-3 mb-8">
                {[
                  "ISO certified manufacturing process",
                  "100% natural pine wood - no additives",
                  "Consistent quality and supply",
                  "Competitive pricing with bulk discounts"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-foreground">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Button asChild>
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight size={18} />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Preview */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <span className="text-primary font-medium mb-4 block">Our Products</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Premium Pine Wood Pellets
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Our wood pellets are manufactured from 100% natural pine wood, ensuring high calorific 
                value, low ash content, and consistent quality. Perfect for industrial boilers, 
                residential heating, and commercial applications.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-accent/50 rounded-xl p-4">
                  <div className="text-2xl font-display font-bold text-primary">4500+</div>
                  <div className="text-sm text-muted-foreground">Kcal/Kg</div>
                </div>
                <div className="bg-accent/50 rounded-xl p-4">
                  <div className="text-2xl font-display font-bold text-primary">&lt;1%</div>
                  <div className="text-sm text-muted-foreground">Ash Content</div>
                </div>
                <div className="bg-accent/50 rounded-xl p-4">
                  <div className="text-2xl font-display font-bold text-primary">6-12mm</div>
                  <div className="text-sm text-muted-foreground">Diameter</div>
                </div>
                <div className="bg-accent/50 rounded-xl p-4">
                  <div className="text-2xl font-display font-bold text-primary">&lt;10%</div>
                  <div className="text-sm text-muted-foreground">Moisture</div>
                </div>
              </div>

              <Button asChild>
                <Link to="/products">
                  View All Products
                  <ArrowRight size={18} />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <img
                src={pellets}
                alt="Pine Wood Pellets"
                className="rounded-2xl shadow-lg w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-20 bg-forest-dark text-primary-foreground">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-cream font-medium mb-4 block">Applications</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Where Our Pellets Are Used
            </h2>
            <p className="text-cream/80 max-w-2xl mx-auto">
              Our premium wood pellets serve diverse industries and residential applications
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {applications.map((app, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-cream/5 backdrop-blur-sm rounded-2xl p-8 border border-cream/10 text-center"
              >
                <div className="w-16 h-16 bg-cream/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <app.icon className="w-8 h-8 text-cream" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">{app.title}</h3>
                <p className="text-cream/70">{app.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button size="lg" variant="hero" asChild>
              <Link to="/applications">
                Explore Applications
                <ArrowRight size={18} />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Sustainability Section */}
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
                alt="Sustainability"
                className="rounded-2xl shadow-lg w-full"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-medium mb-4 block">Sustainability</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Committed to a Greener Future
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                At BEGE, sustainability is at the core of everything we do. Our wood pellets are 
                carbon-neutral, made from renewable pine wood sources, and help reduce dependence 
                on fossil fuels. By choosing BEGE, you're contributing to a cleaner environment.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Carbon-neutral fuel source",
                  "Renewable and sustainable raw materials",
                  "Reduced carbon footprint",
                  "Supporting forest management"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-foreground">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                      <Leaf className="w-4 h-4 text-primary" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-forest-dark to-forest-dark">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
              Ready to Switch to Sustainable Energy?
            </h2>
            <p className="text-cream/80 mb-8 max-w-2xl mx-auto">
              Contact us today to discuss your biomass fuel requirements and get a competitive quote
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="hero" asChild>
                <Link to="/contact">
                  Get in Touch
                  <ArrowRight size={18} />
                </Link>
              </Button>
              <Button size="lg" variant="hero-outline" asChild>
                <a href="tel:+919876543210">Call Now</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
