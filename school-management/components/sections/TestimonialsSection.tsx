import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Marie Dupont",
        role: "Directrice d'École",
        content: "EduLeçon a transformé notre façon d'enseigner. La plateforme est intuitive et nos enseignants l'ont adoptée immédiatement.",
        rating: 5,
    },
    {
        name: "Jean-Pierre Martin",
        role: "Professeur de Mathématiques",
        content: "Le suivi des élèves est remarquable. Je peux identifier rapidement ceux qui ont besoin d'aide supplémentaire.",
        rating: 5,
    },
    {
        name: "Sophie Bernard",
        role: "Formatrice Professionnelle",
        content: "Les rapports détaillés m'aident à améliorer continuellement mes cours. Un outil indispensable!",
        rating: 5,
    },
];

export function TestimonialsSection() {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/50">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                        Témoignages
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                        Ce Que Disent Nos Utilisateurs
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Découvrez les expériences de ceux qui ont choisi EduLeçon pour transformer leur enseignement.
                    </p>
                </div>

                {/* Testimonials Grid */}
                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-card rounded-2xl p-6 shadow-soft border border-border"
                        >
                            {/* Rating */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                ))}
                            </div>

                            {/* Content */}
                            <p className="text-foreground mb-6">&ldquo;{testimonial.content}&rdquo;</p>

                            {/* Author */}
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                                    <span className="font-bold text-primary">{testimonial.name.charAt(0)}</span>
                                </div>
                                <div>
                                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
