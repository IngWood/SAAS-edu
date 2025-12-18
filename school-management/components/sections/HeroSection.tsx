import { Star, BookOpen, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
    return (
        <section id="accueil" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-secondary/30 to-background">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <div className="space-y-8">
                        <div className="inline-flex items-center gap-2 bg-secondary px-4 py-2 rounded-full">
                            <Star className="w-4 h-4 text-primary fill-primary" />
                            <span className="text-sm font-medium text-primary">Plateforme #1 en Gestion de Leçons</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                            Gérez Vos <span className="text-gradient">Leçons</span> et Construisez Votre <span className="text-gradient">Avenir</span>
                        </h1>

                        <p className="text-lg text-muted-foreground max-w-xl">
                            EduLeçon est plus qu&apos;une simple plateforme — c&apos;est un écosystème complet qui permet aux éducateurs de créer, gérer et partager leurs cours avec excellence.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button variant="primary" size="lg">
                                Commencer Maintenant
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                            <Button variant="outline" size="lg">
                                En Savoir Plus
                            </Button>
                        </div>

                        {/* Trust Indicators */}
                        <div className="flex items-center gap-4 pt-4">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-10 h-10 rounded-full bg-primary/20 border-2 border-background flex items-center justify-center">
                                        <span className="text-xs font-bold text-primary">{i}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="text-sm text-muted-foreground">
                                <span className="font-bold text-foreground">250+</span> clients nous font confiance
                            </p>
                        </div>
                    </div>

                    {/* Image/Illustration */}
                    <div className="relative">
                        <div className="w-full h-[400px] lg:h-[500px] bg-gradient-to-br from-primary/20 to-secondary rounded-3xl flex items-center justify-center overflow-hidden shadow-soft">
                            {/* Placeholder for hero image - replace with your image */}
                            <div className="text-center p-8">
                                <BookOpen className="w-24 h-24 text-primary mx-auto mb-6" />
                                <p className="text-xl font-semibold text-foreground">Apprenez, Enseignez, Réussissez</p>
                            </div>
                        </div>
                        {/* Floating Elements */}
                        <div className="absolute -top-4 -right-4 bg-card p-4 rounded-2xl shadow-soft animate-bounce">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                                    <Users className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <p className="font-bold text-foreground">10,000+</p>
                                    <p className="text-sm text-muted-foreground">Utilisateurs</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
