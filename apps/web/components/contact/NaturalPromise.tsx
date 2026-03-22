'use client';

import { motion } from 'framer-motion';
import { Leaf, Droplet, Package, Sparkles, Shield, Heart, Flower2, Sun } from 'lucide-react';

interface NaturalPromiseProps {
  theme: any;
  isMagikPro: boolean;
}

export default function NaturalPromise({ theme, isMagikPro }: NaturalPromiseProps) {
  const promises = [
    {
      icon: Leaf,
      title: "100% Natural",
      description: "Every ingredient is sourced from nature, with no synthetic additives or artificial preservatives.",
      color: "text-green-600",
      bg: "bg-green-50"
    },
    {
      icon: Droplet,
      title: "No Preservatives",
      description: "Our products are free from chemical preservatives, ensuring you get pure goodness in every use.",
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      icon: Package,
      title: "Eco-Friendly",
      description: "Sustainable packaging that's kind to our planet, because nature deserves our care too.",
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    },
    {
      icon: Flower2,
      title: "Pure Ingredients",
      description: "Thoughtfully selected ingredients that are as close to their natural state as possible.",
      color: "text-amber-600",
      bg: "bg-amber-50"
    },
    {
      icon: Shield,
      title: "Lab Tested",
      description: "Rigorously tested for purity, potency, and safety before reaching your doorstep.",
      color: "text-indigo-600",
      bg: "bg-indigo-50"
    },
    {
      icon: Sun,
      title: "Cruelty-Free",
      description: "Never tested on animals. Our love for nature extends to all living beings.",
      color: "text-orange-600",
      bg: "bg-orange-50"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="mb-12"
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-4">
          <Leaf size={16} className="text-green-600" />
          <span className="text-sm font-medium text-green-700">Our Promise to You</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
          Pure by Nature,<br />
          <span style={{ color: theme.primary }}>Trusted by You</span>
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Every product we create reflects our commitment to natural wellness and environmental responsibility.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {promises.map((promise, index) => {
          const Icon = promise.icon;
          return (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`${promise.bg} rounded-2xl p-5 transition-all hover:shadow-md group`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-2.5 bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform`}>
                  <Icon size={20} className={promise.color} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">{promise.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{promise.description}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}