'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, Shield, BarChart3, Workflow, Clock, Users } from 'lucide-react';

const DEFAULT_FEATURES = {
  title: 'Powerful Features Built for Scale',
  subtitle: 'Everything you need to automate, optimize, and accelerate your business operations',
  features: [
    {
      icon: 'Zap',
      title: 'Lightning Fast Automation',
      description:
        'Deploy intelligent workflows that execute in milliseconds, reducing manual tasks by up to 90% while maintaining precision and reliability.',
      badge: 'Core',
    },
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Bank-grade encryption and compliance with SOC 2, GDPR, and HIPAA standards. Your data stays protected with zero-trust architecture.',
      badge: 'Security',
    },
    {
      icon: 'BarChart3',
      title: 'Advanced Analytics',
      description:
        'Real-time insights and predictive analytics powered by machine learning. Make data-driven decisions with confidence.',
      badge: 'Analytics',
    },
    {
      icon: 'Workflow',
      title: 'Seamless Integration',
      description:
        'Connect with 500+ tools and platforms through our robust API ecosystem. No-code integrations that work out of the box.',
      badge: 'Integration',
    },
    {
      icon: 'Clock',
      title: '24/7 Monitoring',
      description:
        'Continuous system monitoring with intelligent alerting. Proactive issue detection before they impact your operations.',
      badge: 'Monitoring',
    },
    {
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Built-in collaboration tools with role-based permissions, real-time updates, and seamless communication workflows.',
      badge: 'Collaboration',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  const getIcon = (iconName: string) => {
    const icons = {
      Zap,
      Shield,
      BarChart3,
      Workflow,
      Clock,
      Users,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Zap;
    return <IconComponent className="h-8 w-8 text-primary" />;
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300 group"
            >
              <CardContent className="p-8">
                {/* Icon and Badge */}
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </div>

                {/* Hover Effect Line */}
                <div className="mt-6 h-1 bg-gradient-to-r from-primary to-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-muted text-muted-foreground p-8 rounded-lg border border-border">
            <p className="text-lg mb-4">Ready to transform your business operations?</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                30-day free trial
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                No credit card required
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                Setup in minutes
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
