import { Target, Heart, Lightbulb, Shield } from "lucide-react";

const values = [
    {
        icon: Target,
        title: "Notre Mission",
        description: "Démocratiser l'accès à une éducation de qualité en fournissant des outils innovants aux enseignants et formateurs.",
    },
    {
        icon: Heart,
        title: "Notre Passion",
        description: "Nous croyons que chaque élève mérite un enseignement personnalisé et engageant pour atteindre son plein potentiel.",
    },
    {
        icon: Lightbulb,
        title: "Notre Vision",
        description: "Devenir la référence mondiale en matière de plateforme éducative, en innovant constamment pour l'avenir.",
    },
    {
        icon: Shield,
        title: "Nos Engagements",
        description: "Protection des données, transparence totale et accompagnement personnalisé pour tous nos utilisateurs.",
    },
];

export function AboutSection() {
    return (
        <section id="a-propos" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background to-secondary/20">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                        À Propos de Nous
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                        Qui Sommes-Nous ?
                    </h2>
                    <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
                        EduLeçon est née de la conviction que la technologie peut transformer l&apos;éducation.
                        Fondée par des passionnés de l&apos;enseignement, notre équipe travaille chaque jour pour
                        offrir les meilleurs outils aux éducateurs du monde entier.
                    </p>
                </div>

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
                    {/* Image Placeholder */}
                    <div className="relative">
                        <div className="w-full h-[400px] bg-gradient-to-br from-primary/20 to-secondary rounded-3xl flex items-center justify-center overflow-hidden shadow-soft">
                            {/* Placeholder for about image */}
                            <div className="text-center p-8">
                                <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <span className="text-5xl font-bold text-primary">E</span>
                                </div>
                                <p className="text-xl font-semibold text-foreground">Notre Équipe</p>
                                <p className="text-muted-foreground">Plus de 50 experts dévoués</p>
                            </div>
                        </div>
                        {/* Decorative Elements */}
                        <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary/20 rounded-2xl blur-xl"></div>
                        <div className="absolute -top-4 -right-4 w-32 h-32 bg-secondary rounded-2xl blur-xl"></div>
                    </div>

                    {/* Description */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-foreground">
                            Une Histoire de Passion pour l&apos;Éducation
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                            Depuis notre création, nous avons accompagné des milliers d&apos;enseignants et d&apos;institutions
                            dans leur transformation numérique. Notre plateforme a été conçue avec et pour les éducateurs,
                            en plaçant toujours l&apos;expérience utilisateur au cœur de nos développements.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            Aujourd&apos;hui, EduLeçon c&apos;est une communauté grandissante de professionnels de l&apos;éducation
                            qui partagent une même vision : rendre l&apos;apprentissage plus accessible, plus engageant et plus efficace.
                        </p>
                        <div className="grid grid-cols-3 gap-6 pt-4">
                            <div className="text-center">
                                <p className="text-3xl font-bold text-primary">5+</p>
                                <p className="text-sm text-muted-foreground">Années d&apos;expérience</p>
                            </div>
                            <div className="text-center">
                                <p className="text-3xl font-bold text-primary">50+</p>
                                <p className="text-sm text-muted-foreground">Experts dévoués</p>
                            </div>
                            <div className="text-center">
                                <p className="text-3xl font-bold text-primary">15+</p>
                                <p className="text-sm text-muted-foreground">Pays desservis</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Values Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {values.map((value, index) => (
                        <div
                            key={index}
                            className="bg-card rounded-2xl p-6 shadow-soft border border-border hover-lift group text-center"
                        >
                            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors duration-300">
                                <value.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                            </div>
                            <h4 className="text-lg font-bold text-foreground mb-2">{value.title}</h4>
                            <p className="text-sm text-muted-foreground">{value.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
