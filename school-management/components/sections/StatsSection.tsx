import { Users, BookOpen, Star, BarChart3 } from "lucide-react";

const stats = [
    { icon: Users, value: "10,000+", label: "Utilisateurs Actifs" },
    { icon: BookOpen, value: "500+", label: "Leçons Créées" },
    { icon: Star, value: "98%", label: "Taux de Satisfaction" },
    { icon: BarChart3, value: "50+", label: "Écoles Partenaires" },
];

export function StatsSection() {
    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <stat.icon className="w-8 h-8 text-primary-foreground" />
                            </div>
                            <p className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-2">{stat.value}</p>
                            <p className="text-primary-foreground/80">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
