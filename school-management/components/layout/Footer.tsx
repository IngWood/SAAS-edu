import { Button } from "@/components/ui/Button";

export function Footer() {
    return (
        <footer className="bg-foreground text-background py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                                <span className="text-primary-foreground font-bold text-xl">E</span>
                            </div>
                            <span className="text-2xl font-bold">EduLeçon</span>
                        </div>
                        <p className="text-background/70">
                            La plateforme de gestion de leçons qui transforme l&apos;éducation.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Liens Rapides</h4>
                        <ul className="space-y-2">
                            {["Accueil", "À Propos", "Services", "Contact"].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-background/70 hover:text-background transition-colors">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-semibold mb-4">Services</h4>
                        <ul className="space-y-2">
                            {["Gestion des Cours", "Suivi Élèves", "Rapports", "Support"].map((service) => (
                                <li key={service}>
                                    <a href="#" className="text-background/70 hover:text-background transition-colors">
                                        {service}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-semibold mb-4">Contact</h4>
                        <ul className="space-y-2 text-background/70">
                            <li>contact@edulecon.com</li>
                            <li>+33 1 23 45 67 89</li>
                            <li>Paris, France</li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-background/20 pt-8 text-center text-background/70">
                    <p>&copy; 2024 EduLeçon. Tous droits réservés.</p>
                </div>
            </div>
        </footer>
    );
}
