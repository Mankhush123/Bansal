import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { ArrowRight, CheckCircle, Package, Flame, Droplets, Ruler, Award } from "lucide-react";
import pellets from "@/assets/9mm-pellets.png" ;
import sixpellets from "@/assets/6mm-pellets.png";
import factory from "@/assets/factory.jpg";


const specifications = [
  { label: "Diameter", value: "6-12 mm", icon: Ruler },
  { label: "Length", value: "10-40 mm", icon: Ruler },
  { label: "Calorific Value", value: "4500+ kcal/kg", icon: Flame },
  { label: "Moisture Content", value: "< 10%", icon: Droplets },
  { label: "Ash Content", value: "< 1%", icon: Package },
  { label: "Bulk Density", value: "650-700 kg/m³", icon: Package },
];

const packaging = [
  { size: "25 kg", description: "PP bags - ideal for retail and small users" },
  { size: "50 kg", description: "PP bags - suitable for medium-scale users" },
  { size: "1 MT", description: "Jumbo bags - perfect for industrial clients" },
  { size: "Bulk", description: "Loose supply - for large industrial operations" }
];

const benefits = [
  "100% natural pine wood - no additives or binders",
  "High calorific value for maximum energy output",
  "Low ash content for cleaner combustion",
  "Consistent size and quality for reliable performance",
  "Low moisture content for efficient burning",
  "Carbon-neutral and environmentally friendly",
  "Cost-effective alternative to fossil fuels",
  "Easy storage and handling"
];

const Products = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-forest-dark text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,hsl(var(--forest-light)/0.3),transparent_70%)]" />
        </div>
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-cream font-medium mb-4 block">Our Products</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              Premium Pine Wood Pellets
            </h1>
            <p className="text-lg md:text-xl text-cream/90 leading-relaxed">
              High-quality biomass fuel manufactured from 100% natural pine wood, 
              designed for maximum efficiency and minimal environmental impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Product Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src={pellets}
                alt="9mm Pine Wood Pellets"
                className="rounded-2xl shadow-lg w-full"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-medium mb-4 block">Premium Quality</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                9mm Pine Wood Pellets
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Our pine wood pellets are manufactured using state-of-the-art technology from 
                carefully selected, sustainably sourced pine wood. The result is a premium 
                biomass fuel that delivers consistent performance and exceptional value.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Each pellet is carefully crafted to meet international quality standards, 
                ensuring high calorific value, low ash content, and reliable combustion 
                characteristics for all your energy needs.
              </p>
               {/* Product Details – Blue Bag Table */}
          <div className="mt-16 overflow-x-auto">
            <h3 className="text-2xl font-display font-bold text-foreground mb-6 text-center">
              Product Details – Blue Bag
            </h3>

            <table className="w-full border border-border rounded-xl overflow-hidden">
              <thead className="bg-accent">
                <tr>
                  <th className="text-left p-4 text-foreground font-semibold border-b border-border">
                    Detail
                  </th>
                  <th className="text-left p-4 text-foreground font-semibold border-b border-border">
                    Other
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="p-4 text-muted-foreground">Saw Dust</td>
                  <td className="p-4 text-foreground">&lt;  6%</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 text-muted-foreground">Mustard</td>
                  <td className="p-4 text-foreground">&lt; 8%</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 text-muted-foreground">Ground Nuts</td>
                  <td className="p-4 text-foreground">Below ash 8%</td>
                </tr>
           
                <tr>
                  <td className="p-4 text-muted-foreground">Size</td>
                  <td className="p-4 text-foreground">9 MM- 12 MM</td>
                </tr>
              </tbody>
            </table>
          </div>
          <br>
          </br>
              <Button size="lg" asChild>
                <Link to="/contact">
                  Request Quote
                  <ArrowRight size={18} />
                </Link>
              </Button>
            </motion.div>

            
          </div>
        </div>



        
      </section>

      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src={sixpellets}
                alt="6mm Pine Wood Pellets"
                className="rounded-2xl shadow-lg w-full"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-medium mb-4 block">Premium Quality</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                6mm Pine Wood Pellets
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Our pine wood pellets are manufactured using state-of-the-art technology from 
                carefully selected, sustainably sourced pine wood. The result is a premium 
                biomass fuel that delivers consistent performance and exceptional value.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Each pellet is carefully crafted to meet international quality standards, 
                ensuring high calorific value, low ash content, and reliable combustion 
                characteristics for all your energy needs.
              </p>
               {/* Product Details – Blue Bag Table */}
          <div className="mt-16 overflow-x-auto">
            <h3 className="text-2xl font-display font-bold text-foreground mb-6 text-center">
              Product Details – Blue Bag
            </h3>

            <table className="w-full border border-border rounded-xl overflow-hidden">
              <thead className="bg-accent">
                <tr>
                  <th className="text-left p-4 text-foreground font-semibold border-b border-border">
                    Detail
                  </th>
                  <th className="text-left p-4 text-foreground font-semibold border-b border-border">
                    Other
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="p-4 text-muted-foreground">Moisture</td>
                  <td className="p-4 text-foreground">&lt; 5%</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 text-muted-foreground">ASH</td>
                  <td className="p-4 text-foreground">&lt; 2.75%</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 text-muted-foreground">GCV</td>
                  <td className="p-4 text-foreground">4500 +2% Kcal/KG</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 text-muted-foreground">Bulk Density</td>
                  <td className="p-4 text-foreground">650–700 kg/m³</td>
                </tr>
                <tr>
                  <td className="p-4 text-muted-foreground">Size</td>
                  <td className="p-4 text-foreground">6 MM</td>
                </tr>
              </tbody>
            </table>
          </div>
          <br>
          </br>
              <Button size="lg" asChild>
                <Link to="/contact">
                  Request Quote
                  <ArrowRight size={18} />
                </Link>
              </Button>
            </motion.div>

            
          </div>
        </div>



        
      </section>


      {/* Specifications */}
      <section className="py-20 bg-cream">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium mb-4 block">Technical Details</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Product Specifications
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our pellets meet stringent quality parameters for optimal performance
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specifications.map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-sm border border-border flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center flex-shrink-0">
                  <spec.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{spec.label}</p>
                  <p className="text-xl font-display font-bold text-foreground">{spec.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

         
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-medium mb-4 block">Why Choose Our Pellets</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Benefits of BEGE Pellets
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Our wood pellets offer numerous advantages over traditional fuels, 
                making them the ideal choice for environmentally conscious businesses.
              </p>
              
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3 text-foreground">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src={factory}
                alt="Manufacturing Excellence"
                className="rounded-2xl shadow-lg w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Packaging Options */}
      <section className="py-20 bg-accent/50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium mb-4 block">Flexible Options</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Packaging & Supply
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We offer flexible packaging options to suit your requirements
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packaging.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-sm border border-border text-center"
              >
                <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Package className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-display font-bold text-foreground mb-2">{pkg.size}</h3>
                <p className="text-muted-foreground text-sm">{pkg.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="bg-forest-dark rounded-3xl p-8 md:p-12 text-primary-foreground">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-cream/10 rounded-xl flex items-center justify-center mb-6">
                  <Award className="w-8 h-8 text-cream" />
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
                  Quality Assurance
                </h3>
                <p className="text-cream/80 leading-relaxed">
                  Every batch of our pellets undergoes rigorous quality testing to ensure 
                  consistency in calorific value, moisture content, and ash content. Our 
                  ISO-certified manufacturing process guarantees that you receive only the 
                  best quality pellets, every time.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4"
              >
                {[
                  { label: "ISO Certified", value: "9001:2015" },
                  { label: "Quality Tested", value: "100%" },
                  { label: "Customer Satisfaction", value: "98%" },
                  { label: "On-time Delivery", value: "99%" }
                ].map((stat, index) => (
                  <div key={index} className="bg-cream/10 rounded-xl p-4 text-center">
                    <div className="text-2xl font-display font-bold text-cream">{stat.value}</div>
                    <div className="text-sm text-cream/70">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-cream">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Ready to Order?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contact us for pricing, bulk orders, and customized solutions for your energy needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/contact">
                  Get a Quote
                  <ArrowRight size={18} />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="tel:+919876543210">Call Us Now</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
