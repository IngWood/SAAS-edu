import { Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function NewsletterSection() {
    return (
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
            <div className="max-w-4xl mx-auto">
                <div className="bg-card rounded-3xl p-8 lg:p-12 shadow-soft border border-border text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Mail className="w-8 h-8 text-primary" />
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                        Abonnez-vous à Notre Newsletter
                    </h2>

                    <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                        Rejoignez des milliers d&apos;éducateurs et recevez les dernières actualités, conseils et offres exclusives directement dans votre boîte mail.
                    </p>

                    <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Entrez votre email..."
                            className="flex-1 px-6 py-3 rounded-full border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <Button variant="primary" size="md" type="submit">
                            S&apos;abonner
                        </Button>
                    </form>
                </div>
            </div>
        </section>
    );
}
