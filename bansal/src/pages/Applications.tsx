import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { ArrowRight, Factory, Building2, Hotel, Warehouse, Home, Flame, CheckCircle } from "lucide-react";
import factory from "@/assets/factory.jpg";

const applications = [
  {
    icon: Factory,
    title: "Industrial Boilers",
    description: "Our wood pellets are ideal for industrial steam generation and power production. They provide consistent heat output and are compatible with most biomass boiler systems.",
    benefits: ["High calorific value for efficient steam generation", "Low ash content reduces maintenance", "Consistent quality ensures reliable operation", "Cost-effective fuel alternative"]
  },
  {
    icon: Building2,
    title: "Power Plants",
    description: "BEGE pellets can be used in co-firing applications or dedicated biomass power plants, offering a renewable energy solution for electricity generation.",
    benefits: ["Carbon-neutral energy production", "Compatible with existing infrastructure", "Reduces carbon footprint", "Government incentives available"]
  },
  {
    icon: Hotel,
    title: "Commercial Heating",
    description: "Hotels, hospitals, and institutional buildings can benefit from our pellets for space heating and hot water generation through biomass heating systems.",
    benefits: ["Clean and efficient heating", "Lower operational costs", "Green building certification", "Reliable fuel supply"]
  },
  {
    icon: Warehouse,
    title: "Manufacturing Units",
    description: "Textile mills, food processing units, and other manufacturing facilities use our pellets for process heating and steam requirements.",
    benefits: ["Suitable for process heating", "Consistent heat output", "Easy storage and handling", "Reduced fuel costs"]
  },
  {
    icon: Home,
    title: "Residential Heating",
    description: "Modern pellet stoves and boilers in homes can use our premium pellets for efficient and eco-friendly heating during winters.",
    benefits: ["Clean burning with minimal ash", "Easy to use and store", "Economical heating solution", "Environmentally friendly"]
  },
  {
    icon: Flame,
    title: "Thermal Applications",
    description: "Various thermal applications including kilns, dryers, and furnaces across industries can utilize our pellets as a sustainable fuel source.",
    benefits: ["High temperature applications", "Controlled combustion", "Reduced emissions", "Versatile fuel option"]
  }
];

const industries = [
  "Textile Industry",
  "Food Processing",
  "Pharmaceuticals",
  "Paper & Pulp",
  "Chemical Industry",
  "Dairy Industry",
  "Brick Kilns",
  "Steel Industry"
];

const Applications = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-forest-dark text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--forest-light)/0.3),transparent_70%)]" />
        </div>
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-cream font-medium mb-4 block">Applications</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              Where Our Pellets Make a Difference
            </h1>
            <p className="text-lg md:text-xl text-cream/90 leading-relaxed">
              From industrial boilers to residential heating, BEGE wood pellets serve 
              diverse applications across multiple industries and sectors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Applications Grid */}
      <section className="py-20 md:py-28">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium mb-4 block">Use Cases</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Applications of Wood Pellets
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our premium wood pellets are versatile and suitable for a wide range of applications
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {applications.map((app, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center mb-4">
                  <app.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                  {app.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">{app.description}</p>
                <ul className="space-y-2">
                  {app.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-foreground">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-20 bg-cream">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-medium mb-4 block">Industries We Serve</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Trusted Across Industries
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                BEGE wood pellets are trusted by businesses across various industries for their 
                consistent quality and reliable performance. Our fuel solutions help industries 
                reduce their carbon footprint while maintaining operational efficiency.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                {industries.map((industry, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-background rounded-lg p-3"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-foreground text-sm font-medium">{industry}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src={factory}
                alt="Industrial Application"
                className="rounded-2xl shadow-lg w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="bg-accent/50 rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
                  Advantages of Switching to Biomass
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Switching to biomass pellets offers numerous benefits for your business and the environment.
                </p>
                <ul className="space-y-3">
                  {[
                    "Up to 40% reduction in fuel costs",
                    "Carbon-neutral energy source",
                    "Government subsidies and incentives",
                    "Reduced dependence on fossil fuels",
                    "Lower maintenance costs",
                    "Improved environmental compliance"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-foreground">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-8 shadow-sm"
              >
                <h4 className="text-xl font-display font-semibold text-foreground mb-4">
                  Environmental Impact
                </h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">CO2 Reduction</span>
                      <span className="text-primary font-semibold">85%</span>
                    </div>
                    <div className="h-2 bg-accent rounded-full overflow-hidden">
                      <div className="h-full w-[85%] bg-primary rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">SOx Reduction</span>
                      <span className="text-primary font-semibold">90%</span>
                    </div>
                    <div className="h-2 bg-accent rounded-full overflow-hidden">
                      <div className="h-full w-[90%] bg-primary rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Particulate Reduction</span>
                      <span className="text-primary font-semibold">75%</span>
                    </div>
                    <div className="h-2 bg-accent rounded-full overflow-hidden">
                      <div className="h-full w-[75%] bg-primary rounded-full" />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-4">
                  *Compared to traditional coal-based fuel
                </p>
              </motion.div>
            </div>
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
              Ready to Make the Switch?
            </h2>
            <p className="text-cream/80 mb-8 max-w-2xl mx-auto">
              Contact us to discuss how our wood pellets can benefit your specific application
            </p>
            <Button size="lg" variant="hero" asChild>
              <Link to="/contact">
                Get Started
                <ArrowRight size={18} />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Applications;
