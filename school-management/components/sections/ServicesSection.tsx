import { BookOpen, Users, BarChart3, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const services = [
    {
        icon: BookOpen,
        title: "Gestion des Cours",
        description: "Créez et organisez vos cours avec une interface intuitive. Ajoutez des vidéos, documents et quiz interactifs.",
    },
    {
        icon: Users,
        title: "Suivi des Élèves",
        description: "Suivez la progression de chaque élève en temps réel. Identifiez les points forts et les axes d'amélioration.",
    },
    {
        icon: BarChart3,
        title: "Rapports Détaillés",
        description: "Obtenez des analyses complètes sur les performances. Prenez des décisions basées sur des données concrètes.",
    },
    {
        icon: Clock,
        title: "Support 24/7",
        description: "Notre équipe est disponible à tout moment pour vous accompagner dans votre réussite éducative.",
    },
];

const features = [
    "Interface intuitive et facile à utiliser",
    "Intégration avec les outils existants",
    "Sécurité des données garantie",
    "Mises à jour régulières et nouvelles fonctionnalités",
];

export function ServicesSection() {
    return (
        <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block bg-secondary text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                        Nos Services
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                        Une Plateforme Complète pour l&apos;Éducation
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Découvrez tous les outils dont vous avez besoin pour créer une expérience d&apos;apprentissage exceptionnelle.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-card rounded-2xl p-6 shadow-soft border border-border hover-lift group"
                        >
                            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                            <p className="text-muted-foreground">{service.description}</p>
                        </div>
                    ))}
                </div>

                {/* Features List */}
                <div className="mt-16 grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-foreground">
                            Pourquoi Choisir EduLeçon ?
                        </h3>
                        <div className="space-y-4">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                                    <span className="text-foreground">{feature}</span>
                                </div>
                            ))}
                        </div>
                        <Button variant="primary" size="lg">
                            Découvrir Plus
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </div>
                    <div className="bg-gradient-to-br from-secondary to-primary/10 rounded-3xl p-8 h-[350px] flex items-center justify-center">
                        {/* Placeholder for feature image */}
                        <div className="text-center">
                            <BarChart3 className="w-20 h-20 text-primary mx-auto mb-4" />
                            <p className="text-lg font-semibold text-foreground">Analytiques Avancées</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
